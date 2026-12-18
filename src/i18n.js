import strings from './en/ui.json' with { type: 'json' }

// The language is part of the URL. Each server render has its own Vite context.
export const language = typeof window === 'undefined'
  ? (typeof __LANGUAGE__ === 'undefined' ? 'ro' : __LANGUAGE__)
  : /^\/en(?:\/|$)/.test(window.location.pathname) ? 'en' : 'ro'

export function tr(text) {
  return language === 'en' ? strings[text] ?? text : text
}

// Source strings are the translation keys. Keep IDs, paths and other data intact.
export function localize(value, dictionary, locale = language) {
  if (locale !== 'en') return value
  if (typeof value === 'string') return Object.hasOwn(dictionary, value) ? dictionary[value] : value
  if (Array.isArray(value)) return value.map(item => localize(item, dictionary, locale))
  if (!value || typeof value !== 'object' || value instanceof RegExp) return value
  return Object.fromEntries(Object.entries(value).map(([key, item]) =>
    [key, localize(item, dictionary, locale)]))
}
