import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import path from 'node:path'
import test from 'node:test'

import { dict } from '../lib/i18n.ts'
import { credentialItems, publishedCredentials } from '../lib/credentials.ts'
import { publishedGalleryProjects } from '../lib/gallery.ts'
import { journalArticles } from '../lib/journal-data.ts'
import { coverVariantFor, coverVariants, isVisible, minutesOf, sortArticles } from '../lib/journal.ts'
import { labExperiments } from '../lib/lab-data.ts'
import { isVisible as isLabVisible, safeUrl, sortExperiments } from '../lib/lab.ts'
import { evaluateClamp, evaluateContrast, evaluateRbacAction, evaluateRbacMatrix, normalizeHex } from '../lib/lab-simulators.ts'
import { getProject, otherProject, projects } from '../lib/projects.ts'
import { site } from '../lib/site.ts'

const root = path.resolve(import.meta.dirname, '..')
const publicFile = (webPath) => path.join(root, 'public', webPath.replace(/^\/+/, ''))

function assertStructureParity(enNode, arNode, prefix = 'dict') {
  assert.equal(typeof enNode, typeof arNode, `Type mismatch at ${prefix}`)

  if (Array.isArray(enNode)) {
    assert.ok(Array.isArray(arNode), `Expected array at ${prefix} in ar`)
    assert.equal(enNode.length, arNode.length, `Array length mismatch at ${prefix}`)
    enNode.forEach((item, idx) => assertStructureParity(item, arNode[idx], `${prefix}[${idx}]`))
    return
  }

  if (enNode && typeof enNode === 'object') {
    const ignoreOptional = (keys) => (prefix.startsWith('dict.aboutSection.rows[') ? keys.filter((k) => k !== 'ltr') : keys)
    const enKeys = ignoreOptional(Object.keys(enNode)).sort()
    const arKeys = ignoreOptional(Object.keys(arNode)).sort()
    assert.deepEqual(enKeys, arKeys, `Key mismatch at ${prefix}`)
    for (const k of enKeys) {
      assertStructureParity(enNode[k], arNode[k], `${prefix}.${k}`)
    }
    return
  }

  if (typeof enNode === 'string') {
    assert.ok(enNode.trim().length > 0, `Empty string at ${prefix} (en)`)
    assert.ok(arNode.trim().length > 0, `Empty string at ${prefix} (ar)`)
  }
}

test('i18n: EN and AR dictionaries have full structural parity and privacy compliance', () => {
  assertStructureParity(dict.en, dict.ar)
  assert.equal('location' in dict.en, false)
  assert.equal('location' in dict.ar, false)
  assert.equal('experienceSection' in dict.en, false)
  assert.equal('experienceSection' in dict.ar, false)
  assert.match(dict.en.kicker, /FULL-STACK DEVELOPER & COMPUTER SYSTEMS ENGINEER/i)
  assert.match(dict.ar.kicker, /Full-Stack/)
})

test('journal: visibility rules enforce required fields on published articles', () => {
  const validPublished = {
    id: 'a1',
    slug: 'valid-post',
    status: 'published',
    category: 'engineering',
    date: '2026-05-01',
    title: { en: 'Valid Title', ar: 'عنوان صالح' },
    excerpt: { en: 'Valid excerpt.', ar: 'مقتطف صالح.' },
    tags: ['nextjs'],
    body: [{ type: 'p', text: { en: 'Hello world', ar: 'مرحبا بالعالم' } }],
  }

  assert.equal(isVisible(validPublished), true)
  assert.equal(isVisible({ ...validPublished, date: null }), false)
  assert.equal(isVisible({ ...validPublished, date: 'not-a-date' }), false)
  assert.equal(isVisible({ ...validPublished, slug: '   ' }), false)
  assert.equal(isVisible({ ...validPublished, title: { en: ' ', ar: 'عنوان' } }), false)
  assert.equal(isVisible({ ...validPublished, excerpt: { en: 'Excerpt', ar: '' } }), false)
})

test('journal: sortArticles orders newest first without mutating input', () => {
  const base = {
    status: 'published',
    category: 'notes',
    title: { en: 'T', ar: 'ع' },
    excerpt: { en: 'E', ar: 'م' },
    tags: [],
    body: [],
  }
  const input = [
    { ...base, id: 'old', slug: 'old', date: '2025-01-10' },
    { ...base, id: 'undated', slug: 'undated', date: null },
    { ...base, id: 'new', slug: 'new', date: '2026-03-15' },
  ]
  const sorted = sortArticles(input)
  assert.deepEqual(sorted.map((x) => x.slug), ['new', 'old', 'undated'])
  assert.deepEqual(input.map((x) => x.slug), ['old', 'undated', 'new'])
})

test('journal: coverVariantFor, minutesOf, and local draft entries are well-formed', () => {
  const slugs = new Set()
  for (const a of journalArticles) {
    assert.equal(slugs.has(a.slug), false, `Duplicate article slug: ${a.slug}`)
    slugs.add(a.slug)
    assert.ok(coverVariants.includes(coverVariantFor(a)))
    const m = minutesOf(a)
    assert.ok(m.en >= 1 && m.ar >= 1)
  }
})

test('projects & gallery: featured projects, gallery URLs, and ready media assets exist on disk', () => {
  assert.deepEqual(projects.map((p) => p.slug), ['talaq', 'edutrack'])
  assert.equal(getProject('talaq')?.name, 'TALAQ')
  assert.equal(getProject('edutrack')?.name, 'EduTrack')
  assert.equal(otherProject('talaq')?.slug, 'edutrack')
  assert.equal(getProject('unknown'), undefined)

  assert.ok(existsSync(publicFile(site.portrait.src)), `Missing portrait: ${site.portrait.src}`)

  for (const p of projects) {
    assert.ok(p.links.live.startsWith('https://'))
    assert.ok(p.links.github.startsWith('https://'))
    for (const m of [...p.media, ...(p.extra ?? [])]) {
      if (m.ready) {
        assert.ok(existsSync(publicFile(m.file)), `Missing featured project asset: ${m.file}`)
      }
    }
  }

  assert.ok(publishedGalleryProjects.length >= 3)
  for (const g of publishedGalleryProjects) {
    assert.equal(g.status, 'published')
    if (g.links?.live) assert.doesNotThrow(() => new URL(g.links.live))
    if (g.links?.github) assert.doesNotThrow(() => new URL(g.links.github))
    for (const m of g.media) {
      if (m.ready) {
        assert.ok(existsSync(publicFile(m.file)), `Missing gallery asset: ${m.file}`)
      }
    }
  }
})

test('credentials: verified documents exist, reserved slots stay hidden, and details match records', () => {
  assert.equal(credentialItems.length, 4)
  assert.equal(credentialItems.filter((c) => c.status === 'reserved').length, 2)
  assert.equal(publishedCredentials.length, 2)
  assert.deepEqual(
    publishedCredentials.map((c) => c.id),
    ['approved-technologies', 'code-tech-frontend'],
  )

  for (const item of publishedCredentials) {
    assert.equal(item.status, 'published')
    assert.ok(item.document.path.startsWith('/files/credentials/'))
    assert.ok(existsSync(publicFile(item.document.path)), `Missing credential PDF: ${item.document.path}`)
  }
})

test('lab: isVisible hardens whitespace, sortExperiments is immutable, safeUrl blocks unsafe schemes', () => {
  const valid = {
    id: 'test-exp',
    slug: 'test-exp',
    status: 'published',
    kind: 'interface',
    stage: 'shipped',
    order: 2,
    title: { en: 'Valid', ar: 'صالح' },
    summary: { en: 'Valid summary', ar: 'ملخص صالح' },
    stack: ['TypeScript'],
  }

  assert.equal(isLabVisible(valid), true)
  assert.equal(isLabVisible({ ...valid, slug: '   ' }), false)
  assert.equal(isLabVisible({ ...valid, title: { en: ' ', ar: 'صالح' } }), false)
  assert.equal(isLabVisible({ ...valid, summary: { en: 'Valid', ar: '  ' } }), false)

  const list = [
    { ...valid, id: 'second', order: 2 },
    { ...valid, id: 'first', order: 1 },
  ]
  const sorted = sortExperiments(list)
  assert.deepEqual(sorted.map((x) => x.id), ['first', 'second'])
  assert.deepEqual(list.map((x) => x.id), ['second', 'first'])

  assert.equal(safeUrl('  https://example.com/demo '), 'https://example.com/demo')
  assert.equal(safeUrl('javascript:alert(1)'), undefined)
  assert.equal(safeUrl('/relative/path'), undefined)
})

test('lab: published interactive experiments and simulator calculations match expected invariants', () => {
  assert.equal(labExperiments.length, 3)
  assert.deepEqual(
    labExperiments.map((e) => e.interactive),
    ['rtl', 'contrast', 'rbac'],
  )
  for (const exp of labExperiments) {
    assert.equal(exp.status, 'published')
    assert.equal(isLabVisible(exp), true)
    assert.ok(exp.stack.length >= 3)
  }

  assert.equal(normalizeHex('abc'), '#AABBCC')
  assert.equal(normalizeHex('#70152f'), '#70152F')
  assert.equal(normalizeHex('badhex'), null)

  const pair = evaluateContrast('#2D1C18', '#F3E6D5')
  assert.ok(pair && pair.ratio > 10)
  assert.equal(pair.aaaNormal, true)

  const clampedMin = evaluateClamp(1.25, 3.0, 2.5, 320)
  assert.equal(clampedMin.clampedState, 'min')
  assert.equal(clampedMin.resolvedPx, 20)

  const clampedMax = evaluateClamp(1.25, 3.0, 2.5, 1440)
  assert.equal(clampedMax.clampedState, 'max')
  assert.equal(clampedMax.resolvedPx, 40)

  assert.equal(
    evaluateRbacAction({ role: 'customer', isOwner: true, isAssigned: false, status: 'open', action: 'reply_public' }).allow,
    true,
  )
  assert.equal(
    evaluateRbacAction({ role: 'customer', isOwner: true, isAssigned: false, status: 'resolved', action: 'reply_public' }).allow,
    false,
  )
  assert.equal(
    evaluateRbacAction({ role: 'agent', isOwner: false, isAssigned: false, status: 'open', action: 'add_internal_note' }).allow,
    false,
  )
  assert.equal(
    evaluateRbacAction({ role: 'agent', isOwner: false, isAssigned: true, status: 'in_progress', action: 'close_ticket' }).allow,
    false,
  )
  assert.ok(evaluateRbacMatrix({ role: 'manager', isOwner: false, isAssigned: false, status: 'open' }).every((r) => r.allow))
})
