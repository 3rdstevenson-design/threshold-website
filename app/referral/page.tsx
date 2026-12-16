import type { Metadata } from 'next'
import { metadata as bookMetadata } from '../book/page'
import BookPageContent from '@/components/BookPageContent'

// /referral is the same booking page as /book. It exists so the QR code on the
// physician referral pad lands on its own URL, which Vercel Web Analytics counts
// separately: visits here are patients who came from a doctor's office.
// Kept out of search results; /book stays the canonical page. It offers only the free call, not the in-person
// evaluation (Lars, 2026-12-02).
export const metadata: Metadata = {
  ...bookMetadata,
  alternates: { canonical: 'https://www.larsstevenson.com/book' },
  robots: { index: false, follow: true },
}

export default function ReferralPage() {
  return <BookPageContent callOnly />
}
