# AgDR-0001: Export the public web landing as HTML

Status: Accepted for the owner-requested landing update under issue #2.

## Context

The web index redirected every visitor to login. The owner requested a public Arabic landing and searchable content.

## Decision

Use Expo Router static output. Export the landing content and metadata into the initial HTML.
Keep native entry directed to login. Allow only the web index through the anonymous route guard.
Render no account screen content for anonymous visitors. Mark account and authentication routes with `noindex, nofollow`.
Preserve Expo route files during deployment preparation. Do not replace them with the landing HTML.

## Consequences

Cloudflare Pages can serve the landing without JavaScript. Existing fixed routes retain direct navigation.
New dynamic routes will need explicit static parameters or a different deployment model.
The isolated build uses the existing production Supabase project and existing empty remote API configuration.
This change does not enable report analysis through a new backend.

## Rollback

Restore the previous Cloudflare deployment. Revert this ticket's source changes before the next build.

## Build note

The local runtime is Node 25.6.0. Build with `NODE_OPTIONS=--no-experimental-webstorage` to avoid its incomplete server-side localStorage implementation.
The hosting documentation targets Node 22.13.0.

## Glossary

Static output: HTML generated during the build.
Anonymous visitor: a visitor without an authenticated session or active demonstration mode.
