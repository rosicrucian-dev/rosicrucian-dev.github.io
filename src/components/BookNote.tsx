import { Fragment } from 'react'

import { type Book } from '@/lib/books'

// One paragraph under a book's author: "Read it on the web at
// agelesswisdom.school. Previously published under the titles A, B, and
// C." Either sentence only where the book has it: a web reader (`site`),
// and the titles it was printed under before (`previously`), each linked
// to where it can be read under that name.
export function BookNote({
  book,
  className,
  linkClassName,
}: {
  book: Book
  className?: string
  linkClassName?: string
}) {
  const titles = book.previously ?? []
  if (!book.site && titles.length === 0) return null
  return (
    <p className={className}>
      {book.site && (
        <>
          Read it on the web at{' '}
          <a href={book.site.url} className={linkClassName}>
            {book.site.name}
          </a>
          .
        </>
      )}
      {book.site && titles.length > 0 && ' '}
      {titles.length > 0 && (
        <>
          Previously published under the{' '}
          {titles.length === 1 ? 'title' : 'titles'}{' '}
          {titles.map((t, i) => (
            <Fragment key={t.url}>
              {i > 0 && (i === titles.length - 1 ? ', and ' : ', ')}
              <a href={t.url} className={linkClassName}>
                <i>{t.title}</i>
              </a>
            </Fragment>
          ))}
          .
        </>
      )}
    </p>
  )
}
