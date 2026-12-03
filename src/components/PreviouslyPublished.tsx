import { Fragment } from 'react'

import { type Book } from '@/lib/books'

// "Previously published under the titles A, B, and C.", each title a link
// to where it can be read under that name: the School of Ageless Wisdom's
// five printed volumes, each a page on agelesswisdom.school.
export function PreviouslyPublished({
  book,
  className,
  linkClassName,
}: {
  book: Book
  className?: string
  linkClassName?: string
}) {
  const titles = book.previously ?? []
  if (titles.length === 0) return null
  return (
    <p className={className}>
      Previously published under the {titles.length === 1 ? 'title' : 'titles'}{' '}
      {titles.map((t, i) => (
        <Fragment key={t.url}>
          {i > 0 && (i === titles.length - 1 ? ', and ' : ', ')}
          <a href={t.url} className={linkClassName}>
            <i>{t.title}</i>
          </a>
        </Fragment>
      ))}
      .
    </p>
  )
}
