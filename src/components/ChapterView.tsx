import { useEffect, useState } from 'react'
import { chapterByKey, chapterLabel, loadChapter, type ChapterMeta } from '../content/chapters'
import { BOOK_TITLE, CHAPTER_KEYS, PARTS, labelFor } from '../content/book'
import type { Chapter } from '../content/types'
import { hrefFor } from '../utils/route'
import { glossify } from './glossary'
import { ChapterPeople, ChapterTimeline } from './history'
import { revealDetails } from './content'

/** 学習順に並べた、執筆済みの章 */
const ordered = CHAPTER_KEYS.map((k) => chapterByKey.get(k)).filter((c): c is ChapterMeta => c != null)

export function ChapterView({ chapter, section, query, restoreY }: { chapter: ChapterMeta; section: string | null; query?: string; restoreY: number | null }) {
  const [loaded, setLoaded] = useState<{ key: string; full?: Chapter; failed?: boolean } | null>(null)
  useEffect(() => {
    let live = true
    loadChapter(chapter.key).then(
      (full) => live && setLoaded({ key: chapter.key, full }),
      () => live && setLoaded({ key: chapter.key, failed: true }),
    )
    return () => {
      live = false
    }
  }, [chapter.key])
  const state = loaded?.key === chapter.key ? loaded : null
  const full = state?.full

  const idx = ordered.indexOf(chapter)
  const prev = ordered[idx - 1]
  const next = ordered[idx + 1]
  const part = PARTS.find((p) => p.id === chapter.part)

  // 節へのハッシュ遷移では固定ヘッダー分を CSS の scroll-margin で避ける
  useEffect(() => {
    if (!full) return
    if (section) {
      const target = document.getElementById(section)
      if (target) {
        revealDetails(target)
        if (query) {
          const words = query.toLowerCase().trim().split(/\s+/)
          for (const detail of target.querySelectorAll<HTMLDetailsElement>('details')) {
            if (words.some((word) => detail.textContent.toLowerCase().includes(word))) {
              revealDetails(detail)
              detail.open = true
            }
          }
        }
        if (restoreY == null) target.scrollIntoView()
      }
    }
    if (restoreY != null || !section) scrollTo(0, restoreY ?? 0)
  }, [chapter.key, section, query, restoreY, full])

  useEffect(() => {
    document.title = `${chapterLabel(chapter)} ${chapter.title} | ${BOOK_TITLE}`
  }, [chapter])

  return (
    <article className="chapter" key={chapter.key}>
      <header className="chapter-head">
        <p className="chapter-part">
          {part?.title && <span>{part.title}</span>}
          <span className="chapter-num">{chapterLabel(chapter)}</span>
        </p>
        <h1>{chapter.title}</h1>
        <p className="chapter-summary">{chapter.summary}</p>
      </header>

      {state?.failed && (
        <p className="chapter-loading">
          本文を読み込めませんでした。
          <a href={hrefFor(chapter.key)} onClick={() => location.reload()}>
            ページを再読み込み
          </a>
          してください。
        </p>
      )}
      {!state && <p className="chapter-loading">本文を読み込んでいます</p>}
      {full?.sections.map((s, index) => (
        <section key={s.id} id={s.id} className="section" aria-labelledby={`${s.id}-h`}>
          <h2 id={`${s.id}-h`}>
            <a className="anchor" href={hrefFor(chapter.key, s.id)}>
              {s.title}
            </a>
          </h2>
          {glossify(s.body, { chapter: chapter.key, section: s.id })}
          {index === 0 && full.events && <ChapterTimeline chapterKey={chapter.key} events={full.events} />}
        </section>
      ))}

      <nav className="prev-next" aria-label="前後の章">
        {prev ? (
          <a className="prev" href={hrefFor(prev.key)}>
            <span className="pn-label">前の章</span>
            {chapterLabel(prev)} {prev.title}
          </a>
        ) : (
          <span />
        )}
        {next ? (
          <a className="next" href={hrefFor(next.key)}>
            <span className="pn-label">次の章</span>
            {chapterLabel(next)} {next.title}
          </a>
        ) : (
          <span />
        )}
      </nav>

      {full && (
        <div className="chapter-reference">
          {chapter.people && <ChapterPeople ids={chapter.people} />}
          {full.sources && full.sources.length > 0 && (
            <details className="chapter-disclosure chapter-sources">
              <summary>参照資料</summary>
              <ul>
                {full.sources.map((source) => (
                  <li key={source.href}>
                    <a href={source.href}>{source.title}</a>
                    <span className="source-note">{source.note}（{source.accessedAt}参照）</span>
                  </li>
                ))}
              </ul>
            </details>
          )}
          {chapter.prerequisites.length > 0 && (
            <details className="chapter-disclosure">
              <summary>背景をたどる章</summary>
              <ul>
                {chapter.prerequisites.map((key) => (
                  <li key={key}><a href={hrefFor(key)}>{labelFor(key)} {chapterByKey.get(key)?.title}</a></li>
                ))}
              </ul>
            </details>
          )}
        </div>
      )}
    </article>
  )
}
