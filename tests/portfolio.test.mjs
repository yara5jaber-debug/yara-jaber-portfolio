import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { registerHooks } from 'node:module'
import path from 'node:path'
import test from 'node:test'

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith('@/')) {
      return nextResolve(new URL(`../${specifier.slice(2)}.ts`, import.meta.url).href, context)
    }
    if ((specifier.startsWith('./') || specifier.startsWith('../')) && !path.extname(specifier)) {
      return nextResolve(`${specifier}.ts`, context)
    }
    return nextResolve(specifier, context)
  },
})

const { dict } = await import('../lib/i18n.ts')
const { getVerifiedCredentials } = await import('../lib/credentials-source.ts')
const { buildPortfolioKnowledge, featuredFacts } = await import('../lib/knowledge.ts')
const { skillGroups, skills, skillsOf } = await import('../lib/skills.ts')
import { ASK_ENDPOINT, askYara } from '../lib/ask.ts'
import { ASK_MAX_QUESTION_LENGTH, askAnswerLanguage, formatAskAnswer, isAskLang, normalizeQuestion, validateQuestion } from '../lib/ask-validation.ts'
import { normalizeContact, prepareMailto, prepareWhatsApp, submitContact, validateContact } from '../lib/contact.ts'
import { credentialItems, publishedCredentials } from '../lib/credentials.ts'
import { publishedGalleryProjects } from '../lib/gallery.ts'
import { labExperiments } from '../lib/lab-data.ts'
import { isVisible as isLabVisible, safeUrl, sortExperiments } from '../lib/lab.ts'
import { evaluateClamp, evaluateContrast, evaluateRbacAction, evaluateRbacMatrix, normalizeHex } from '../lib/lab-simulators.ts'
import { getProject, otherProject, projects } from '../lib/projects.ts'
import { allowAsk } from '../lib/rate-limit.ts'
import { site } from '../lib/site.ts'

const { POST: askRoutePost } = await import('../app/api/ask/route.ts')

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
  assert.match(dict.en.kicker, /FRONT-END DEVELOPER \| REACT\.JS \| NEXT\.JS \| TYPESCRIPT/i)
  assert.match(dict.ar.kicker, /React\.js \| Next\.js \| TypeScript/)
  assert.deepEqual(dict.en.aboutSection.title, ['Front-end today.', 'Full-stack tomorrow.'])
  assert.deepEqual(dict.ar.aboutSection.title, ['مطوّرة واجهات أمامية اليوم،', 'ومطوّرة Full-Stack غدًا.'])
  assert.equal(dict.en.aboutSection.rows.find((r) => r.k === 'Languages')?.v, 'Arabic · English')
  assert.equal(dict.ar.aboutSection.rows.find((r) => r.k === 'اللغات')?.v, 'العربية · الإنجليزية')
  assert.ok(existsSync(publicFile(site.cv)), `Missing final CV PDF: ${site.cv}`)
  assert.ok(existsSync(path.join(root, 'docs', 'cv', 'Yara-Hamed-Jaber-CV.html')))
  assert.equal('journal' in dict.en.nav, false)
  assert.equal('journal' in dict.ar.nav, false)
  assert.equal('journalSection' in dict.en, false)
  assert.equal('journalSection' in dict.ar, false)
})

test('journal removal: articles archived and permanent redirects configured', async () => {
  assert.ok(existsSync(path.join(root, 'docs', 'archive', 'journal-articles.json')))
  const { default: nextConfig } = await import('../next.config.ts')
  const redirects = await nextConfig.redirects()
  assert.deepEqual(
    redirects.map((r) => [r.source, r.destination, r.permanent]),
    [
      ['/journal', '/#projects', true],
      ['/journal/:slug', '/#projects', true],
    ],
  )

  for (const seg of ['about', 'projects', 'skills', 'experience', 'services', 'lab', 'contact']) {
    assert.ok(existsSync(path.join(root, 'app', seg, 'page.tsx')), `Missing dedicated page route: /${seg}`)
  }
  const { default: sitemapFn } = await import('../app/sitemap.ts')
  const entries = sitemapFn()
  for (const seg of ['/about', '/projects', '/skills', '/experience', '/services', '/lab', '/contact']) {
    assert.ok(entries.some((e) => e.url.endsWith(seg)), `Missing sitemap entry for ${seg}`)
  }
})

test('projects & gallery: featured projects, gallery URLs, and ready media assets exist on disk', () => {
  assert.deepEqual(projects.map((p) => p.slug), ['talaq', 'edutrack'])
  assert.equal(getProject('talaq')?.name, 'TALAQ')
  assert.equal(getProject('edutrack')?.name, 'EduTrack')
  assert.equal(otherProject('talaq')?.slug, 'edutrack')
  assert.equal(getProject('unknown'), undefined)

  assert.ok(existsSync(publicFile(site.portrait.src)), `Missing portrait: ${site.portrait.src}`)
  assert.ok(existsSync(publicFile(site.ogImage)), `Missing OG image: ${site.ogImage}`)

  const aiGroup = skillGroups.find((g) => g.id === 'ai')
  assert.ok(aiGroup)
  const aiSkills = skillsOf('ai')
  assert.equal(aiSkills.length, 9)
  assert.equal(new Set(skills.map((s) => s.id)).size, skills.length)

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
  assert.equal(credentialItems.length, 6)
  assert.equal(credentialItems.filter((c) => c.status === 'reserved').length, 2)
  assert.deepEqual(
    publishedCredentials.map((c) => c.id),
    ['approved-technologies', 'code-tech-frontend', 'afaaqware-frontend', 'khibra-web-ai'],
  )

  const afaaqware = getVerifiedCredentials().find((item) => item.id === 'afaaqware-frontend')
  assert.equal(afaaqware?.kind, 'certificate')
  assert.deepEqual(afaaqware.title, {
    en: 'Front-End Training Program',
    ar: 'البرنامج التدريبي لتطوير الواجهات الأمامية',
  })
  assert.deepEqual(afaaqware.issuer, { en: 'AfaaqWare — Egypt', ar: 'AfaaqWare — مصر' })
  assert.deepEqual(afaaqware.hours, { en: '60 Training Hours', ar: '٦٠ ساعة تدريبية' })
  assert.deepEqual(afaaqware.period, { en: 'November 2026', ar: 'نوفمبر ٢٠٢٦' })
  assert.equal(afaaqware.certificateId, 'AFW-FE-R08-0001')

  const khibra = getVerifiedCredentials().find((item) => item.id === 'khibra-web-ai')
  assert.equal(khibra?.kind, 'certificate')
  assert.deepEqual(khibra.title, {
    en: 'Web Developer in the Era of AI',
    ar: 'مطوّر الويب في عصر الذكاء الاصطناعي',
  })
  assert.deepEqual(khibra.hours, { en: '10 Training Hours', ar: '١٠ ساعات تدريبية' })
  assert.deepEqual(khibra.period, { en: 'January 2, 2027', ar: '٢ يناير ٢٠٢٧' })
  assert.equal(khibra.certificateId, 'KH-CERT-2027-EJ5U')
  assert.deepEqual(khibra.badge, { en: 'Certificate of Attendance', ar: 'شهادة حضور' })
  assert.equal(khibra.document.path, '/files/credentials/khibra-web-ai-certificate.pdf')
  assert.equal(khibra.document.available, true)
  assert.equal(afaaqware.document.path, '/files/credentials/afaaqware-frontend-certificate.pdf')
  assert.equal(afaaqware.document.available, true)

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

test('ask yara: validation, grounded knowledge, and isolated rate limiter obey safety rules', () => {
  assert.equal(ASK_ENDPOINT, '/api/ask')
  assert.equal(isAskLang('en'), true)
  assert.equal(isAskLang('ar'), true)
  assert.equal(isAskLang('fr'), false)
  assert.equal(askAnswerLanguage('TALAQ ما هو مشروع', 'en'), 'ar')
  assert.equal(askAnswerLanguage('What is TALAQ?', 'ar'), 'en')
  assert.equal(askAnswerLanguage('123?', 'ar'), 'ar')
  assert.equal(formatAskAnswer('## Projects\n\n- **TALAQ**\n- [EduTrack](https://example.com)'), 'Projects\n\n• TALAQ\n• EduTrack')
  assert.equal(formatAskAnswer('كلمة '.repeat(75)), `${'كلمة '.repeat(69)}كلمة…`)

  assert.equal(normalizeQuestion('  hello\x00\x1b   world\n\t '), 'hello world')
  assert.deepEqual(validateQuestion('   '), { ok: false, error: 'required' })
  assert.deepEqual(validateQuestion('a'.repeat(ASK_MAX_QUESTION_LENGTH)), {
    ok: true,
    question: 'a'.repeat(ASK_MAX_QUESTION_LENGTH),
  })
  assert.deepEqual(validateQuestion('a'.repeat(ASK_MAX_QUESTION_LENGTH + 1)), {
    ok: false,
    error: 'too_long',
  })

  assert.deepEqual(featuredFacts.map((f) => f.id), ['talaq', 'edutrack'])
  assert.match(site.whatsapp, /^https:\/\/wa\.me\/[1-9]\d{6,14}$/)

  for (const lang of ['en', 'ar']) {
    const context = buildPortfolioKnowledge(lang)
    assert.ok(context.includes('TALAQ'))
    assert.ok(context.includes('EduTrack'))
    assert.ok(context.includes('Approved Technologies W.L.L.'))
    assert.ok(context.includes('Code Tech'))
    assert.ok(context.includes(lang === 'en' ? 'Front-End Training Program' : 'البرنامج التدريبي لتطوير الواجهات الأمامية'))
    assert.ok(context.includes('yara.5jaber@gmail.com'))
    assert.ok(context.includes(site.whatsapp))
    assert.equal(/gaza/i.test(context), false)
    assert.equal(context.includes('reserved-credential'), false)
    assert.equal(context.includes('Draft:'), false)
    assert.equal(context.includes('مسودة:'), false)
  }

  const req = new Request('http://localhost:3000/api/ask', {
    headers: { 'x-forwarded-for': '198.51.100.42' },
  })
  for (let i = 0; i < 6; i++) assert.equal(allowAsk(req), true)
  assert.equal(allowAsk(req), false)
})

test('ask yara route: enforces origin, content-type, byte cap, validation, 503 fallback, and rate limit', async () => {
  const prevKey = process.env.GEMINI_API_KEY
  delete process.env.GEMINI_API_KEY

  try {
    const badOrigin = await askRoutePost(
      new Request('http://localhost:3000/api/ask', {
        method: 'POST',
        headers: { origin: 'https://evil.example', host: 'localhost:3000', 'content-type': 'application/json' },
        body: JSON.stringify({ question: 'Hi', lang: 'en' }),
      }),
    )
    assert.equal(badOrigin.status, 403)

    const badType = await askRoutePost(
      new Request('http://localhost:3000/api/ask', {
        method: 'POST',
        headers: { 'content-type': 'text/plain' },
        body: 'hello',
      }),
    )
    assert.equal(badType.status, 415)

    const tooLarge = await askRoutePost(
      new Request('http://localhost:3000/api/ask', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ question: 'x'.repeat(2600), lang: 'en' }),
      }),
    )
    assert.equal(tooLarge.status, 413)

    const badLang = await askRoutePost(
      new Request('http://localhost:3000/api/ask', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ question: 'What is TALAQ?', lang: 'fr' }),
      }),
    )
    assert.equal(badLang.status, 400)

    const tooLongQuestion = await askRoutePost(
      new Request('http://localhost:3000/api/ask', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ question: 'a'.repeat(501), lang: 'en' }),
      }),
    )
    assert.equal(tooLongQuestion.status, 400)

    const unconfigured = await askRoutePost(
      new Request('http://localhost:3000/api/ask', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '198.51.100.99' },
        body: JSON.stringify({ question: 'What is TALAQ?', lang: 'en' }),
      }),
    )
    assert.equal(unconfigured.status, 503)
    assert.equal(unconfigured.headers.get('cache-control'), 'no-store')
    assert.deepEqual(await unconfigured.json(), { error: 'not_configured' })
  } finally {
    if (prevKey !== undefined) process.env.GEMINI_API_KEY = prevKey
    else delete process.env.GEMINI_API_KEY
  }
})

test('ask yara route & client: bounded retries, distinct 429/503 upstream mapping, and diagnostic sanitization', async () => {
  const prevKey = process.env.GEMINI_API_KEY
  const prevFetch = globalThis.fetch
  const prevConsoleError = console.error
  const logs = []
  process.env.GEMINI_API_KEY = 'AIzaFakeSecretKeyForUnitTest12345'
  console.error = (...args) => logs.push(args)

  try {
    // 1. Transient 503 followed by 200 succeeds on retry (2 attempts)
    let calls = 0
    globalThis.fetch = async (_url, init) => {
      calls += 1
      const instruction = JSON.parse(init.body).systemInstruction.parts[0].text
      assert.match(instruction, /باللغة العربية/)
      assert.match(instruction, /70/)
      if (calls === 1) {
        return Response.json(
          { error: { code: 503, status: 'UNAVAILABLE', message: 'Service overloaded' } },
          { status: 503 },
        )
      }
      return Response.json({ candidates: [{ content: { parts: [{ text: '**TALAQ** منصة عربية لإدارة تذاكر الدعم.' }] } }] })
    }
    const recovered = await askRoutePost(
      new Request('http://localhost:3000/api/ask', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.10' },
        body: JSON.stringify({ question: 'TALAQ ما هو مشروع', lang: 'en' }),
      }),
    )
    assert.equal(calls, 2)
    assert.equal(recovered.status, 200)
    assert.deepEqual(await recovered.json(), { answer: 'TALAQ منصة عربية لإدارة تذاكر الدعم.' })

    // 2. Persistent upstream 429 exhausts 2 retries (3 attempts total) and returns 429
    calls = 0
    globalThis.fetch = async () => {
      calls += 1
      return Response.json(
        { error: { code: 429, status: 'RESOURCE_EXHAUSTED', message: 'Quota exceeded for key=AIzaFakeSecretKeyForUnitTest12345' } },
        { status: 429 },
      )
    }
    const rateLimited = await askRoutePost(
      new Request('http://localhost:3000/api/ask', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.11' },
        body: JSON.stringify({ question: 'What is EduTrack?', lang: 'en' }),
      }),
    )
    assert.equal(calls, 3)
    assert.equal(rateLimited.status, 429)
    assert.deepEqual(await rateLimited.json(), { error: 'upstream_rate_limited' })

    // 3. Persistent upstream 503 returns 503 upstream_unavailable (distinct from not_configured & 502)
    calls = 0
    globalThis.fetch = async () => {
      calls += 1
      return Response.json(
        { error: { code: 503, status: 'UNAVAILABLE', message: 'Model temporarily unavailable' } },
        { status: 503 },
      )
    }
    const unavailable = await askRoutePost(
      new Request('http://localhost:3000/api/ask', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.12' },
        body: JSON.stringify({ question: 'Skills?', lang: 'en' }),
      }),
    )
    assert.equal(calls, 3)
    assert.equal(unavailable.status, 503)
    assert.deepEqual(await unavailable.json(), { error: 'upstream_unavailable' })

    // 4. Non-retryable 400 fails immediately without retrying and returns 502
    calls = 0
    globalThis.fetch = async () => {
      calls += 1
      return Response.json({ error: { code: 400, status: 'INVALID_ARGUMENT', message: 'Bad request' } }, { status: 400 })
    }
    const badUpstream = await askRoutePost(
      new Request('http://localhost:3000/api/ask', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.13' },
        body: JSON.stringify({ question: 'Skills?', lang: 'en' }),
      }),
    )
    assert.equal(calls, 1)
    assert.equal(badUpstream.status, 502)
    assert.deepEqual(await badUpstream.json(), { error: 'upstream_failed' })

    // 5. Diagnostic logs never leak the API key
    const serializedLogs = JSON.stringify(logs)
    assert.equal(serializedLogs.includes('AIzaFakeSecretKeyForUnitTest12345'), false)
    assert.ok(serializedLogs.includes('[redacted]'))

    // 6. Client askYara maps distinct 503/429 responses cleanly
    globalThis.fetch = async () => Response.json({ error: 'not_configured' }, { status: 503 })
    assert.deepEqual(await askYara('Hi', 'en'), { status: 'unavailable' })

    globalThis.fetch = async () => Response.json({ error: 'upstream_unavailable' }, { status: 503 })
    assert.deepEqual(await askYara('Hi', 'en'), { status: 'error' })

    globalThis.fetch = async () => Response.json({ error: 'upstream_rate_limited' }, { status: 429 })
    assert.deepEqual(await askYara('Hi', 'ar'), { status: 'limited' })

    // 7. Thrown fetch errors log sanitized catch diagnostics (kind, errorName, message, attempt, elapsedMs)
    logs.length = 0
    globalThis.fetch = async () => {
      const err = new TypeError('fetch failed for key=AIzaFakeSecretKeyForUnitTest12345')
      err.cause = { code: 'ENOTFOUND', message: 'getaddrinfo ENOTFOUND generativelanguage.googleapis.com' }
      throw err
    }
    const netFail = await askRoutePost(
      new Request('http://localhost:3000/api/ask', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.14' },
        body: JSON.stringify({ question: 'Network test?', lang: 'en' }),
      }),
    )
    assert.equal(netFail.status, 502)
    assert.deepEqual(await netFail.json(), { error: 'upstream_failed' })
    assert.ok(logs.length >= 1)
    const lastCatchLog = logs[logs.length - 1][1]
    assert.equal(lastCatchLog.kind, 'network')
    assert.equal(lastCatchLog.errorName, 'TypeError')
    assert.equal(typeof lastCatchLog.elapsedMs, 'number')
    assert.ok(lastCatchLog.message.includes('ENOTFOUND'))
    assert.equal(JSON.stringify(logs).includes('AIzaFakeSecretKeyForUnitTest12345'), false)
  } finally {
    globalThis.fetch = prevFetch
    console.error = prevConsoleError
    if (prevKey !== undefined) process.env.GEMINI_API_KEY = prevKey
    else delete process.env.GEMINI_API_KEY
  }
})

test('contact: validation, mailto and WhatsApp handoffs, honeypot, and browser delivery', async () => {
  const clean = normalizeContact({
    topic: 'project',
    name: '  Yara\r\nTester  ',
    email: '  visitor@example.com\x00 ',
    message: 'Hello!\r\nLet us work together.',
  })
  assert.equal(clean.name, 'Yara Tester')
  assert.equal(clean.email, 'visitor@example.com')
  assert.equal(clean.message, 'Hello!\nLet us work together.')

  assert.deepEqual(validateContact({ topic: 'hello', name: '', email: 'bad-email', message: 'Hi' }), {
    email: 'invalid',
    message: 'required',
  })

  const mailto = prepareMailto(
    { topic: 'role', name: 'Alex', email: 'alex@example.com', message: 'Role inquiry' },
    { project: 'Project inquiry', role: 'Opportunity', hello: 'Hello' },
    'yara.5jaber@gmail.com',
  )
  assert.ok(mailto.startsWith('mailto:yara.5jaber@gmail.com?subject='))
  assert.ok(mailto.includes('Opportunity'))

  const whatsapp = new URL(prepareWhatsApp(
    { topic: 'project', name: '  سام  ', email: 'sam@example.com', message: 'مرحبًا!\r\nهل نناقش المشروع؟ & التفاصيل' },
    dict.ar.contactSection,
    site.whatsapp,
  ))
  assert.equal(`${whatsapp.origin}${whatsapp.pathname}`, site.whatsapp)
  assert.equal(whatsapp.searchParams.get('text'), 'استفسار عن مشروع\nاسمك: سام\nبريدك الإلكتروني: sam@example.com\n\nمرحبًا!\nهل نناقش المشروع؟ & التفاصيل')
  assert.equal(new URL(prepareWhatsApp(
    { topic: 'hello', name: '', email: '', message: 'Hello there' },
    dict.en.contactSection,
    site.whatsapp,
  )).searchParams.get('text'), 'Hello\n\nHello there')

  const prevKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
  const prevFetch = globalThis.fetch
  const input = { topic: 'project', name: 'Sam', email: 'sam@example.com', message: 'Let us discuss a project.' }
  const meta = { botcheck: false, elapsed: 4000 }
  const send = (details = input, context = meta) => submitContact(details, 'en', context)

  try {
    let requests = 0
    const mock = (response) => async (url, init) => {
      requests += 1
      assert.equal(url, 'https://api.web3forms.com/submit')
      assert.equal(init.headers.Accept, 'application/json')
      assert.deepEqual(JSON.parse(init.body), {
        access_key: 'public-mock-key',
        subject: '[Portfolio] Project inquiry — Sam',
        topic: 'Project inquiry',
        language: 'English',
        message: 'Let us discuss a project.',
        name: 'Sam',
        email: 'sam@example.com',
      })
      return response()
    }
    globalThis.fetch = mock(() => Response.json({ success: true }))

    delete process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
    assert.deepEqual(await send(), { status: 'unavailable' })

    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY = 'public-mock-key'
    assert.deepEqual(await send(input, { ...meta, botcheck: true }), { status: 'rejected' })
    assert.deepEqual(await send(input, { ...meta, elapsed: 500 }), { status: 'tooFast' })
    assert.deepEqual(await send({ ...input, email: 'invalid' }), { status: 'rejected', errors: { email: 'invalid' } })
    assert.deepEqual(await send({ ...input, message: 'https://a.test https://b.test https://c.test' }), { status: 'rejected' })
    assert.equal(requests, 0)
    assert.deepEqual(await send(), { status: 'sent' })
    assert.equal(requests, 1)

    for (const [status, success, expected] of [
      [200, false, 'failed'],
      [200, 'true', 'failed'],
      [400, false, 'rejected'],
      [403, false, 'failed'],
      [429, false, 'limited'],
      [500, true, 'failed'],
      [503, false, 'unavailable'],
    ]) {
      globalThis.fetch = mock(() => Response.json({ success }, { status }))
      assert.deepEqual(await send(), { status: expected })
    }

    globalThis.fetch = mock(() => { throw new TypeError('Network failure') })
    assert.deepEqual(await send(), { status: 'failed' })

    const { default: config } = await import('../next.config.ts')
    const headerRules = await config.headers()
    const csp = headerRules[0].headers.find((header) => header.key === 'Content-Security-Policy')
    assert.ok(csp.value.split('; ').includes("connect-src 'self' https://api.web3forms.com"))
  } finally {
    globalThis.fetch = prevFetch
    if (prevKey !== undefined) process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY = prevKey
    else delete process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
  }
})
