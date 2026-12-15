import { saveDietAndGenerateLocalPlan, buildLocalMealPlan } from '../src/lib/meals/localPlan'
import * as recipes from '../src/lib/nutrition/referenceRecipes'
import * as foods from '../src/lib/nutrition/referenceFoods'
import type { MealItem, MealPlanMeals } from '../src/types'

const mockFrom = jest.fn()
jest.mock('../src/lib/supabase/client', () => ({
  supabase: { from: (table: string) => mockFrom(table) },
}))

type Table = 'food_preferences' | 'meal_plans'
type Failure = { table: Table; phase: 'read' | 'write'; error: Error }
type Write = { table: Table; operation: 'insert' | 'update'; row: Record<string, unknown>; filters: [string, unknown][] }

const item: MealItem = {
  nameAr: 'وجبة اختبار', nameEn: 'Test meal', calories: 300,
  proteinG: 20, carbsG: 30, fatG: 10, sodiumMg: 25,
  ingredientsAr: ['مكوّن'], instructionsAr: 'حضّر الوجبة',
  safetyScore: 'suitable', safetyReasonAr: 'بيانات اختبار', alternatives: [],
}
const meals: MealPlanMeals = { breakfast: item, lunch: item, dinner: item, snack: item, notes: 'خطة اختبار' }
const input = { userId: 'test-owner', date: '2026-12-16', dietType: 'balanced' as const }

function database(existing = false, failure?: Failure) {
  const writes: Write[] = []
  const reads: { table: Table; filters: [string, unknown][] }[] = []
  mockFrom.mockImplementation((table: Table) => {
    const filters: [string, unknown][] = []
    const errorFor = (phase: Failure['phase']) => failure?.table === table && failure.phase === phase ? failure.error : null
    const query = {
      select() { return query },
      eq(field: string, value: unknown) { filters.push([field, value]); return query },
      async maybeSingle() {
        reads.push({ table, filters: [...filters] })
        return { data: existing ? { id: `${table}-existing` } : null, error: errorFor('read') }
      },
      async insert(row: Record<string, unknown>) {
        writes.push({ table, operation: 'insert', row, filters: [] })
        return { error: errorFor('write') }
      },
      update(row: Record<string, unknown>) {
        return {
          async eq(field: string, value: unknown) {
            writes.push({ table, operation: 'update', row, filters: [[field, value]] })
            return { error: errorFor('write') }
          },
        }
      },
    }
    return query
  })
  return { writes, reads }
}

beforeEach(() => {
  jest.restoreAllMocks()
  mockFrom.mockReset()
  jest.spyOn(recipes, 'loadReferenceRecipes').mockResolvedValue([])
  jest.spyOn(recipes, 'buildRecipeMealPlanMeals').mockReturnValue(null)
  jest.spyOn(foods, 'loadReferenceFoodItems').mockResolvedValue([])
  jest.spyOn(foods, 'buildReferenceMealPlanMeals').mockReturnValue(null)
})

afterEach(() => jest.restoreAllMocks())

describe('local plan persistence', () => {
  it('creates owner-scoped preferences and a dated plan with the returned meals', async () => {
    const db = database()
    const result = await saveDietAndGenerateLocalPlan(input)
    expect(db.reads).toEqual([
      { table: 'food_preferences', filters: [['user_id', 'test-owner']] },
      { table: 'meal_plans', filters: [['user_id', 'test-owner'], ['plan_date', '2026-12-16']] },
    ])
    expect(db.writes.map(write => [write.table, write.operation])).toEqual([
      ['food_preferences', 'insert'], ['meal_plans', 'insert'],
    ])
    expect(db.writes[0].row).toMatchObject({ user_id: 'test-owner', diet_type: 'balanced' })
    expect(db.writes[1].row).toMatchObject({ user_id: 'test-owner', plan_date: input.date, meals: result.meals })
    expect(result.meals.breakfast.nameAr).toBeTruthy()
  })

  it('updates existing records without inserting duplicates', async () => {
    const db = database(true)
    await saveDietAndGenerateLocalPlan(input)
    expect(db.writes.map(write => [write.table, write.operation, write.filters])).toEqual([
      ['food_preferences', 'update', [['id', 'food_preferences-existing']]],
      ['meal_plans', 'update', [['id', 'meal_plans-existing']]],
    ])
  })

  it.each([false, true])('propagates preference write failures for existing=%s and never saves the plan', async existing => {
    const error = new Error('preference write rejected')
    const db = database(existing, { table: 'food_preferences', phase: 'write', error })
    await expect(saveDietAndGenerateLocalPlan(input)).rejects.toBe(error)
    expect(db.writes).toHaveLength(1)
    expect(db.writes[0].table).toBe('food_preferences')
    expect(db.reads.some(read => read.table === 'meal_plans')).toBe(false)
  })

  it.each([false, true])('reports plan write failures for existing=%s rather than returning success', async existing => {
    const error = new Error('plan write rejected')
    database(existing, { table: 'meal_plans', phase: 'write', error })
    await expect(saveDietAndGenerateLocalPlan(input)).rejects.toBe(error)
  })

  it.each<Table>(['food_preferences', 'meal_plans'])('does not write a table after its lookup fails: %s', async table => {
    const error = new Error('lookup rejected')
    const db = database(false, { table, phase: 'read', error })
    await expect(saveDietAndGenerateLocalPlan(input)).rejects.toBe(error)
    expect(db.writes.some(write => write.table === table)).toBe(false)
  })

  it('uses recipe meals and their sodium total without loading the food fallback', async () => {
    database()
    jest.mocked(recipes.buildRecipeMealPlanMeals).mockReturnValue(meals)
    const plan = await saveDietAndGenerateLocalPlan(input)
    expect(plan.meals).toBe(meals)
    expect(plan.sodiumMg).toBe(100)
    expect(foods.loadReferenceFoodItems).not.toHaveBeenCalled()
  })

  it('tries the balanced catalog when a selected diet has too few recipes', async () => {
    database()
    await saveDietAndGenerateLocalPlan({ ...input, dietType: 'high_protein' })
    expect(recipes.loadReferenceRecipes).toHaveBeenNthCalledWith(1, 'high_protein')
    expect(recipes.loadReferenceRecipes).toHaveBeenNthCalledWith(2, 'balanced')
    expect(recipes.buildRecipeMealPlanMeals).toHaveBeenCalledWith(expect.objectContaining({ dietType: 'high_protein' }))
  })

  it('falls back to reference foods if recipe loading fails and passes through the profile', async () => {
    database()
    jest.mocked(recipes.loadReferenceRecipes).mockRejectedValue(new Error('catalog unavailable'))
    jest.mocked(foods.buildReferenceMealPlanMeals).mockReturnValue(meals)
    const profile = { goal: 'blood_sugar_control' as const }
    const plan = await saveDietAndGenerateLocalPlan({ ...input, profile })
    expect(plan.meals).toBe(meals)
    expect(foods.buildReferenceMealPlanMeals).toHaveBeenCalledWith(expect.objectContaining({ profile }))
  })

  it('still saves a complete local plan when both remote catalogs are unavailable', async () => {
    const db = database()
    jest.mocked(recipes.loadReferenceRecipes).mockRejectedValue(new Error('offline'))
    jest.mocked(foods.loadReferenceFoodItems).mockRejectedValue(new Error('offline'))
    const plan = await saveDietAndGenerateLocalPlan({ ...input, profile: null })
    expect(plan.aiNotes).toContain('وصفات زاد')
    expect([plan.meals.breakfast, plan.meals.lunch, plan.meals.dinner, plan.meals.snack].every(meal => meal.nameAr.length > 0)).toBe(true)
    expect(db.writes).toHaveLength(2)
  })

  it('uses the dedicated low-FODMAP meals without contacting either catalog', async () => {
    database()
    const plan = await saveDietAndGenerateLocalPlan({ ...input, dietType: 'low_fodmap' })
    expect(plan.meals.notes).toContain('FODMAP')
    expect(plan.meals.lunch.ingredientsAr).toContain('صدر دجاج')
    expect(recipes.loadReferenceRecipes).not.toHaveBeenCalled()
    expect(foods.loadReferenceFoodItems).not.toHaveBeenCalled()
  })

  it('keeps caller-supplied meals intact and totals sodium across all four slots', () => {
    const plan = buildLocalMealPlan(input.date, 'balanced', {}, meals)
    expect(plan.meals).toBe(meals)
    expect(plan.sodiumMg).toBe(100)
    expect(plan.caloriesTarget).toBeGreaterThanOrEqual(1200)
  })
})
