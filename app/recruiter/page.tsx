import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Recruiter from '@/components/Recruiter'

export const metadata: Metadata = {
  title: 'Recruiter view — Yara Jaber',
  description: 'A concise view of Yara Jaber’s work, skills and contact details for hiring managers.',
}

export default function RecruiterPage() {
  return (
    <>
      <Nav />
      <main><Recruiter /></main>
    </>
  )
}