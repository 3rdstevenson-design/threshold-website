import type { Metadata } from 'next'
import { pageMeta } from '@/lib/metadata'
import BookPageContent from '@/components/BookPageContent'

export const metadata: Metadata = {
  ...pageMeta({
    fullTitle: 'Book a Free Call with Dr. Lars Stevenson, DPT | Reston, VA',
    description:
      "Book a free 30-minute video call with Dr. Lars Stevenson, PT, DPT, a Doctor of Physical Therapy in Reston, VA. Tell me what's going on and what you've tried.",
    path: '/book',
  }),
}

export default function BookPage() {
  return <BookPageContent />
}
