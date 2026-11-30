import { useEffect, useState } from 'react'

/**
 * ハッシュルーティング。静的ホスティングでリロードしても壊れない。
 *   #/                トップページ
 *   #/3               第3章の先頭
 *   #/3/structure     第3章の節 id="structure"
 *   #/map             歴史マップ
 *   #/fields          分野から学ぶ（#/fields/p2 で第2部の位置へ）
 *   #/people          科学者図鑑（#/people/newton で人物ページ）
 */
export type Page = 'home' | 'chapter' | 'map' | 'fields' | 'people' | 'person'

export interface Route {
  page: Page
  /** 章のページのときの章のキー */
  chapter: string | null
  /** 章の節、分野のページの部 */
  section: string | null
  /** 人物ページの id */
  id: string | null
  /** 検索結果から来た場合の検索語 */
  query?: string
}

const SITE_PAGES = new Set(['map', 'fields', 'people'])

export function parseHash(hash: string): Route {
  const base: Route = { page: 'home', chapter: null, section: null, id: null }
  const m = /^#\/([\w-]+)(?:\/([\w-]+))?/.exec(hash)
  if (!m) return base
  const [, a, b = null] = m
  if (a === 'people') return b ? { ...base, page: 'person', id: b } : { ...base, page: 'people' }
  if (SITE_PAGES.has(a)) return { ...base, page: a as Page, section: b }
  const query = hash.includes('?') ? new URLSearchParams(hash.slice(hash.indexOf('?') + 1)).get('q') : null
  return { ...base, page: 'chapter', chapter: a, section: b, query: query || undefined }
}

export function hrefFor(chapter: string, section?: string): string {
  return section ? `#/${chapter}/${section}` : `#/${chapter}`
}

export const personHref = (id: string) => `#/people/${id}`

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parseHash(location.hash))
  useEffect(() => {
    const onChange = () => setRoute(parseHash(location.hash))
    addEventListener('hashchange', onChange)
    return () => removeEventListener('hashchange', onChange)
  }, [])
  return route
}
