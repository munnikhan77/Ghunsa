import { defineNuxtRouteMiddleware, navigateTo } from "#imports";

/**
 * Keeps the `lang` query out of the address bar.
 *
 * The reading language lives in a cookie, so the URL never has to carry it:
 * every route looks the same in English and in Nepali. A `?lang=ne` only ever
 * arrives from a shared link — `stores/language.ts` reads it off the incoming
 * request, and this strips it from the URL the visitor is left looking at.
 *
 * Links built for sharing still spell the language out (`useShareLink`),
 * because the messenger or crawler that fetches them has no cookie.
 *
 * Client-only on purpose: redirecting during SSR would add a hop to every
 * Nepali page load, and the server already resolves the language from the
 * query or the cookie, so the rendered tags are correct either way.
 */
export default defineNuxtRouteMiddleware((to) => {
  if (import.meta.server) return;
  if (to.query.lang === undefined) return;

  const query = { ...to.query };
  delete query.lang;

  return navigateTo({ path: to.path, query, hash: to.hash }, { replace: true });
});
