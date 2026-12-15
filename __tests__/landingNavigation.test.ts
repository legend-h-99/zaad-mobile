import { isWebLandingRoute } from '../src/lib/navigation'

describe('public web landing route', () => {
  it.each([[], ['index']])('permits only the web index %j', (...segments) => {
    expect(isWebLandingRoute('web', segments)).toBe(true)
  })

  it.each([['(tabs)'], ['(tabs)', 'index'], ['reports'], ['onboarding'], ['privacy'], ['(auth)', 'login'], ['index', 'reports']])('keeps other routes under their existing guards: %j', (...segments) => {
    expect(isWebLandingRoute('web', segments)).toBe(false)
  })

  it.each(['ios', 'android'])('keeps %s entry behind the native login flow', platform => {
    expect(isWebLandingRoute(platform, [])).toBe(false)
    expect(isWebLandingRoute(platform, ['index'])).toBe(false)
  })
})
