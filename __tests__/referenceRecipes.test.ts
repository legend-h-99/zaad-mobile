import { buildRecipeMealPlanMeals, loadReferenceRecipes } from '../src/lib/nutrition/referenceRecipes'
import type { DietType } from '../src/constants/diets'

const mockFrom = jest.fn()

type TestRecipeRow = Parameters<typeof buildRecipeMealPlanMeals>[0]['rows'][number]

jest.mock('../src/lib/supabase/client', () => ({
  supabase: {
    from: (table: string) => mockFrom(table),
  },
}))

const recipeRows: TestRecipeRow[] = [
  {
    id: 'breakfast-1',
    name_ar: 'جريش خفيف',
    name_en: 'Light jareesh',
    category: 'breakfast',
    prep_time_min: 10,
    cook_time_min: 30,
    calories: 360,
    protein_g: 18,
    carbs_g: 48,
    fat_g: 9,
    sodium_mg: 360,
    suitable_for: ['balanced'],
    avoid_for: [],
    diet_tags: ['balanced'],
    ingredients_ar: ['جريش', 'لبن'],
    instructions_ar: 'يطهى الجريش ببطء.',
  },
  {
    id: 'lunch-1',
    name_ar: 'مطازيز',
    name_en: 'Mutaziz',
    category: 'lunch',
    prep_time_min: 40,
    cook_time_min: 70,
    calories: 520,
    protein_g: 25,
    carbs_g: 64,
    fat_g: 18,
    sodium_mg: 680,
    suitable_for: ['balanced'],
    avoid_for: [],
    diet_tags: ['balanced'],
    ingredients_ar: ['لحم', 'خضار', 'عجين بر'],
    instructions_ar: 'تطهى المطازيز في الصلصة.',
  },
  {
    id: 'dinner-1',
    name_ar: 'شوربة الجمبري',
    name_en: 'Shrimp soup',
    category: 'soup',
    prep_time_min: 15,
    cook_time_min: 25,
    calories: 240,
    protein_g: 26,
    carbs_g: 20,
    fat_g: 7,
    sodium_mg: 560,
    suitable_for: ['balanced', 'high_protein'],
    avoid_for: [],
    diet_tags: ['balanced', 'high_protein'],
    ingredients_ar: ['جمبري', 'طماطم'],
    instructions_ar: 'تطهى الشوربة حتى ينضج الجمبري.',
  },
  {
    id: 'snack-1',
    name_ar: 'هريس المانجو',
    name_en: 'Mango harees',
    category: 'snack',
    prep_time_min: 15,
    cook_time_min: 20,
    calories: 260,
    protein_g: 5,
    carbs_g: 48,
    fat_g: 6,
    sodium_mg: 120,
    suitable_for: ['balanced', 'vegetarian'],
    avoid_for: [],
    diet_tags: ['balanced', 'vegetarian'],
    ingredients_ar: ['مانجو', 'حليب'],
    instructions_ar: 'يخلط الهريس مع المانجو.',
  },
]

describe('reference recipe meal plan', () => {
  it('builds all meal slots from Supabase recipe rows', () => {
    const meals = buildRecipeMealPlanMeals({
      rows: [...recipeRows],
      dietType: 'balanced',
      dietLabel: 'متوازن',
    })

    expect(meals?.breakfast.nameAr).toBe('جريش خفيف')
    expect(meals?.lunch.nameAr).toBe('مطازيز')
    expect(meals?.dinner.nameAr).toBe('شوربة الجمبري')
    expect(meals?.snack.nameAr).toBe('هريس المانجو')
    expect(meals?.notes).toContain('وصفات زاد')
  })

  it('requires enough distinct recipes to fill all meal slots', () => {
    expect(buildRecipeMealPlanMeals({ rows: recipeRows.slice(0, 3), dietType: 'balanced', dietLabel: 'متوازن' })).toBeNull()
    expect(buildRecipeMealPlanMeals({ rows: Array(4).fill(recipeRows[0]), dietType: 'balanced', dietLabel: 'متوازن' })).toBeNull()
  })

  it('falls back across categories without reusing a recipe or mutating the catalog', () => {
    const rows = recipeRows.map(row => ({ ...row, category: 'salad' as const }))
    const original = rows.map(row => row.id)
    const meals = buildRecipeMealPlanMeals({ rows, dietType: 'balanced', dietLabel: 'متوازن' })
    expect(meals).not.toBeNull()
    expect(new Set([meals?.breakfast.nameAr, meals?.lunch.nameAr, meals?.dinner.nameAr, meals?.snack.nameAr]).size).toBe(4)
    expect(rows.map(row => row.id)).toEqual(original)
  })

  it('normalizes missing or non-finite nutrition and retains an Arabic fallback name', () => {
    const rows = recipeRows.map(row => ({ ...row }))
    rows[0] = { ...rows[0], name_en: null, calories: NaN, protein_g: null, carbs_g: Infinity, fat_g: null, sodium_mg: null, ingredients_ar: null, instructions_ar: null, suitable_for: null, diet_tags: null }
    const meals = buildRecipeMealPlanMeals({ rows, dietType: 'balanced', dietLabel: 'متوازن' })
    expect(meals?.breakfast).toMatchObject({ nameEn: rows[0].name_ar, calories: 0, proteinG: 0, carbsG: 0, fatG: 0, sodiumMg: 0, ingredientsAr: [] })
    expect(meals?.breakfast.instructionsAr).toBeTruthy()
  })

  it.each([700, 701])('labels high sodium at the actual boundary: %s mg', sodium => {
    const rows = recipeRows.map(row => row.category === 'lunch' ? { ...row, sodium_mg: sodium } : row)
    const meals = buildRecipeMealPlanMeals({ rows, dietType: 'balanced', dietLabel: 'متوازن' })
    expect(meals?.lunch.sodiumMg).toBe(sodium)
    expect(meals?.lunch.safetyScore).toBe(sodium > 700 ? 'suitable_with_notes' : 'suitable')
  })

  it.each<DietType>(['low_carb', 'keto', 'diabetes_friendly'])('prefers the lower-carbohydrate breakfast for %s', dietType => {
    const higher = { ...recipeRows[0], carbs_g: 80 }
    const lower = { ...higher, id: 'lower-carb', name_ar: 'فطور أقل كربوهيدرات', carbs_g: 10 }
    const meals = buildRecipeMealPlanMeals({ rows: [higher, ...recipeRows.slice(1), lower], dietType, dietLabel: dietType })
    expect(meals?.breakfast.nameAr).toBe(lower.name_ar)
  })

  it('prefers the lower-sodium option under DASH when other nutrition is equal', () => {
    const lower = { ...recipeRows[0], id: 'lower-sodium', name_ar: 'فطور أقل صوديوم', sodium_mg: 20 }
    const meals = buildRecipeMealPlanMeals({ rows: [...recipeRows, lower], dietType: 'dash', dietLabel: 'داش' })
    expect(meals?.breakfast.nameAr).toBe(lower.name_ar)
  })

  it('selects a protein-rich alternative under the high-protein pattern', () => {
    const higher = { ...recipeRows[0], id: 'higher-protein', name_ar: 'فطور غني بالبروتين', protein_g: 35 }
    const meals = buildRecipeMealPlanMeals({ rows: [...recipeRows, higher], dietType: 'high_protein', dietLabel: 'بروتين' })
    expect(meals?.breakfast.nameAr).toBe(higher.name_ar)
  })

  it.each<DietType>(['vegetarian', 'vegan', 'gluten_free'])('ranks an explicitly tagged alternative for %s', dietType => {
    const tagged = { ...recipeRows[0], id: 'tagged', name_ar: 'خيار موسوم', suitable_for: [dietType], diet_tags: [dietType] }
    const meals = buildRecipeMealPlanMeals({ rows: [...recipeRows, tagged], dietType, dietLabel: dietType })
    expect(meals?.breakfast.nameAr).toBe(tagged.name_ar)
  })
})

describe('recipe catalog loading', () => {
  function catalog(response: { data: TestRecipeRow[] | null; error: Error | null }) {
    const or = jest.fn().mockResolvedValue(response)
    const limit = jest.fn().mockReturnValue(Object.assign(Promise.resolve(response), { or }))
    const order = jest.fn().mockReturnValue({ limit })
    const select = jest.fn().mockReturnValue({ order })
    mockFrom.mockReturnValue({ select })
    return { or, limit, order, select }
  }

  beforeEach(() => mockFrom.mockReset())

  it('loads the balanced catalog without a diet filter', async () => {
    const query = catalog({ data: recipeRows, error: null })
    await expect(loadReferenceRecipes('balanced')).resolves.toEqual(recipeRows)
    expect(mockFrom).toHaveBeenCalledWith('recipes')
    expect(query.order).toHaveBeenCalledWith('name_ar')
    expect(query.limit).toHaveBeenCalledWith(120)
    expect(query.or).not.toHaveBeenCalled()
  })

  it('filters a selected diet against both tag fields', async () => {
    const query = catalog({ data: recipeRows, error: null })
    await expect(loadReferenceRecipes('vegan')).resolves.toEqual(recipeRows)
    expect(query.or).toHaveBeenCalledWith('diet_tags.cs.{vegan},suitable_for.cs.{vegan}')
  })

  it('returns an empty catalog for null data', async () => {
    catalog({ data: null, error: null })
    await expect(loadReferenceRecipes('balanced')).resolves.toEqual([])
  })

  it('propagates lookup errors rather than treating them as an empty catalog', async () => {
    const error = new Error('catalog read denied')
    catalog({ data: null, error })
    await expect(loadReferenceRecipes('balanced')).rejects.toBe(error)
  })
})
