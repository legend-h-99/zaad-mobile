/** Only the web index is public; auth and recovery retain their existing rules. */
export function isWebLandingRoute(platform: string, segments: readonly string[]): boolean {
  return platform === 'web' && (segments.length === 0 || (segments.length === 1 && segments[0] === 'index'))
}
