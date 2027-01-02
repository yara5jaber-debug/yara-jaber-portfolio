import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const pdf = '/files/credentials/khibra-web-ai-certificate.pdf'
const cases = ['/projects/talaq', '/projects/edutrack']
const routes = ['/about', '/projects', '/skills', '/experience', '/services', '/lab', '/contact', '/recruiter', ...cases]
const menu = (page: Page) => page.locator('header button[aria-controls="mobile-nav"]')
const wcag = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']

async function checkAxe(page: Page, state: string) {
  const { violations } = await new AxeBuilder({ page }).withTags(wcag).analyze()
  expect(violations.map(({ id, nodes }) => [id, nodes.map(({ target }) => target)]), state).toEqual([])
}

test('dedicated pages, H1, current links and shared Ask Yara', async ({ page }) => {
  await page.goto('/')
  const current = page.locator('header nav a[aria-current]')
  await expect(current).toHaveAttribute('href', '/')
  await expect(current).toHaveAttribute('aria-current', 'page')
  for (const route of routes) {
    expect((await page.goto(route))?.status(), route).toBe(200)
    await expect(page.locator('main h1'), route).toHaveCount(1)
    await expect(page.getByRole('button', { name: 'Ask Yara', exact: true })).toBeVisible()
    if (route === '/skills' || route === '/recruiter') {
      await expect(current, route).toHaveCount(0)
    } else {
      await expect(current).toHaveAttribute('href', cases.includes(route) ? '/projects' : route)
      await expect(current).toHaveAttribute('aria-current', cases.includes(route) ? 'location' : 'page')
    }
  }
  await page.goto('/recruiter')
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  const sitemap = await page.request.get('/sitemap.xml')
  expect(await sitemap.text()).not.toContain('/recruiter')
})

test('homepage and legacy hashes land on an existing section', async ({ page }) => {
  await page.goto('/#projects')
  const current = page.locator('header nav a[aria-current]')
  await expect(current).toHaveAttribute('href', '/projects')
  await expect(current).toHaveAttribute('aria-current', 'location')
  await page.goto('/#gallery')
  await expect(page).toHaveURL(/\/projects#gallery$/)
  await expect(page.locator('#gallery')).toBeInViewport()
})

test('mobile drawer isolates focus and background and restores scroll', async ({ page }) => {
  await page.goto('/')
  const trigger = menu(page)
  const dialog = page.locator('#mobile-nav')
  await expect(trigger).toBeHidden()
  await page.setViewportSize({ width: 390, height: 844 })
  await page.getByRole('button', { name: 'Ask Yara', exact: true }).click()
  await expect(page.locator('#ask-panel')).toBeVisible()
  await page.evaluate(() => window.scrollTo({ top: 480, behavior: 'instant' }))
  const originalScroll = await page.evaluate(() => scrollY)
  await trigger.click()
  await expect(dialog.getByRole('link', { name: 'Home', exact: true })).toBeFocused()
  await page.keyboard.press('Shift+Tab')
  const close = dialog.getByRole('button', { name: 'Close' })
  await expect(close).toBeFocused()
  await page.locator('.ask-launch').evaluate((element) => element.focus())
  await expect(close).toBeFocused()
  await page.mouse.wheel(0, 700)
  expect(await page.evaluate(() => document.body.style.position)).toBe('fixed')
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
  expect(await page.evaluate(() => scrollY)).toBe(originalScroll)
  await expect(page.locator('#ask-panel')).toBeVisible()
  await page.locator('#ask-panel').getByRole('button', { name: 'Close' }).click()

  await trigger.click()
  await page.mouse.click(5, 810)
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
  await trigger.click()
  await page.setViewportSize({ width: 1280, height: 800 })
  await expect(dialog).toBeHidden()
  await expect(page.locator('header .logo')).toBeFocused()
  expect(await page.evaluate(() => document.body.style.position)).toBe('')

  await page.setViewportSize({ width: 768, height: 800 })
  await trigger.click()
  await dialog.getByRole('link', { name: 'Projects', exact: true }).click()
  await expect(page).toHaveURL(/\/projects$/)
  await expect(dialog).toBeHidden()
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
})

test('home previews switch language and preferences survive reload', async ({ page }) => {
  await page.goto('/')
  const html = page.locator('html')
  const about = page.locator('#about')
  await expect(about.getByRole('link', { name: 'Read full profile' })).toBeVisible()
  await page.getByRole('button', { name: /Switch language to Arabic/ }).click()
  await expect(html).toHaveAttribute('dir', 'rtl')
  const arabicLink = about.getByRole('link', { name: 'اقرأ النبذة الكاملة' })
  await expect(arabicLink).toBeVisible()
  await expect(about.getByRole('link', { name: 'Read full profile' })).toHaveCount(0)
  await page.getByRole('button', { name: 'تبديل الوضع الفاتح/الداكن' }).click()
  await expect(html).toHaveAttribute('data-theme', 'dark')
  await page.reload()
  await expect(html).toHaveAttribute('lang', 'ar')
  await expect(html).toHaveAttribute('data-theme', 'dark')
  await arabicLink.click()
  await expect(page).toHaveURL(/\/about$/)
  await expect(html).toHaveAttribute('dir', 'rtl')
})

test('Khibra serves the original PDF in preview and download', async ({ page }) => {
  await page.goto('/experience')
  const card = page.getByRole('article', { name: 'Web Developer in the Era of AI' })
  await expect(card.getByText('Certificate of Attendance', { exact: true })).toBeVisible()
  await expect(card.getByText('KH-CERT-2027-EJ5U')).toBeVisible()
  const trigger = card.getByRole('button', { name: 'Preview PDF' })
  const file = page.waitForResponse((response) => new URL(response.url()).pathname === pdf)
  await trigger.click()
  const preview = page.getByRole('dialog')
  await expect(preview).toBeVisible()
  const response = await file
  expect(response.status()).toBe(200)
  expect(response.headers()['content-type']).toContain('application/pdf')
  expect(response.headers()['x-frame-options']).toBe('SAMEORIGIN')
  await expect(preview.locator('iframe')).toHaveAttribute('src', pdf)
  await preview.getByRole('button', { name: 'Close' }).click()
  await expect(trigger).toBeFocused()
  const saved = page.waitForEvent('download')
  await card.getByRole('link', { name: 'Download PDF' }).click()
  const download = await saved
  expect(download.suggestedFilename()).toBe('khibra-web-ai-certificate.pdf')
  expect(await download.failure()).toBeNull()
})

test('carousel next and previous select distinct screenshots', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/projects')
  const controls = page.getByRole('article', { name: 'TALAQ', exact: true }).getByRole('group', { name: 'Screenshot navigation' })
  const slides = controls.getByRole('button', { name: /^Show screenshot:/ })
  await expect(slides.nth(0)).toHaveAttribute('aria-pressed', 'true')
  await controls.getByRole('button', { name: 'Next screenshot' }).click()
  await expect(slides.nth(1)).toHaveAttribute('aria-pressed', 'true')
  await expect(slides.nth(0)).toHaveAttribute('aria-pressed', 'false')
  await controls.getByRole('button', { name: 'Previous screenshot' }).click()
  await expect(slides.nth(0)).toHaveAttribute('aria-pressed', 'true')
})

test('Ask Yara loads its panel on click and sends a mocked request', async ({ page }) => {
  const answer = 'Yara works with React.js, Next.js, and TypeScript.'
  await page.route('**/api/ask', (route) => route.fulfill({ json: { answer } }))
  await page.goto('/projects/talaq', { waitUntil: 'networkidle' })
  await expect(page.locator('#ask-panel')).toHaveCount(0)
  const panelScript = page.waitForResponse(async (response) =>
    response.request().resourceType() === 'script' && response.ok() && (await response.text()).includes('ask-input'),
  )
  const trigger = page.getByRole('button', { name: 'Ask Yara', exact: true })
  await trigger.click()
  await panelScript
  const panel = page.getByRole('dialog', { name: 'Ask Yara' })
  const input = panel.getByRole('textbox')
  await expect(input).toBeFocused()
  const question = 'What technologies does Yara use?'
  await input.fill(question)
  const request = page.waitForRequest((item) => new URL(item.url()).pathname === '/api/ask' && item.method() === 'POST')
  await panel.getByRole('button', { name: 'Send', exact: true }).click()
  expect((await request).postDataJSON()).toMatchObject({ question, lang: 'en' })
  await expect(panel.getByRole('log')).toContainText(answer)
  await page.keyboard.press('Escape')
  await expect(panel).toBeHidden()
  await expect(trigger).toBeFocused()
})

test('Contact submits to the mock after the minimum fill time', async ({ page }) => {
  await page.route('https://api.web3forms.com/submit', (route) => route.fulfill({
    json: { success: true },
    headers: { 'access-control-allow-origin': '*' },
  }))
  const start = new Date('2027-01-02T10:00:00Z')
  await page.clock.setFixedTime(start)
  await page.goto('/contact')
  await page.locator('#ct-name').fill('Test Reviewer')
  await page.locator('#ct-email').fill('reviewer@example.com')
  await page.locator('#ct-message').fill('Checking contact form validation and mocked submission.')
  await page.clock.setFixedTime(new Date(start.getTime() + 3000))
  const request = page.waitForRequest((item) => item.url() === 'https://api.web3forms.com/submit' && item.method() === 'POST')
  await page.locator('form button[type="submit"]').click()
  expect((await request).postDataJSON()).toMatchObject({ name: 'Test Reviewer', email: 'reviewer@example.com' })
  await expect(page.locator('form [role="status"]')).toHaveText('Your message was sent to Yara.')
})

test('case studies have no horizontal overflow at 320px and 390px in EN/AR', async ({ page }) => {
  for (const lang of ['en', 'ar']) {
    await page.addInitScript((value) => localStorage.setItem('yj-lang', value), lang)
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 844 })
      for (const route of cases) {
        await page.goto(route, { waitUntil: 'networkidle' })
        await expect(page.locator('html')).toHaveAttribute('lang', lang)
        const overflowX = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
        expect(overflowX, `${route} ${lang} ${width}px overflowX`).toBeLessThanOrEqual(0)
      }
    }
  }
})

for (const lang of ['en', 'ar']) {
  for (const theme of ['light', 'dark']) {
    test('axe desktop and mobile open overlays ' + lang + '/' + theme, async ({ page }) => {
      await page.addInitScript(({ lang, theme }) => {
        localStorage.setItem('yj-lang', lang)
        localStorage.setItem('yj-theme', theme)
      }, { lang, theme })
      await page.emulateMedia({ reducedMotion: 'reduce' })
      for (const path of ['/', '/contact', '/experience']) {
        await page.goto(path)
        await expect(page.locator('html')).toHaveAttribute('lang', lang)
        await expect(page.locator('html')).not.toHaveAttribute('data-lang-sync', 'pending')
        await checkAxe(page, path)
      }
      await page.setViewportSize({ width: 390, height: 844 })
      await menu(page).click()
      await expect(page.locator('#mobile-nav')).toBeVisible()
      await checkAxe(page, 'mobile menu')
      await page.keyboard.press('Escape')

      const label = lang === 'ar' ? 'معاينة PDF' : 'Preview PDF'
      await page.getByRole('button', { name: label }).last().click()
      const preview = page.getByRole('dialog')
      await expect(preview).toBeVisible()
      await checkAxe(page, 'certificate preview')
      await preview.getByRole('button', { name: lang === 'ar' ? 'إغلاق' : 'Close' }).click()

      await page.getByRole('button', { name: lang === 'ar' ? 'اسأل يارا' : 'Ask Yara', exact: true }).click()
      await expect(page.locator('#ask-panel')).toBeVisible()
      await checkAxe(page, 'Ask Yara')
    })
  }
}

