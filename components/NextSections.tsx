// TEMPORARY: anchor targets so every nav link and CTA works during intro/hero review.
// Delete this file when the real sections are built.
const ids = ['projects', 'experience', 'journal', 'contact']
export default function NextSections() {
  return (
    <>
      {ids.map((id) => (
        <section key={id} id={id} className="flex min-h-[40svh] items-center justify-center border-t border-dashed border-line px-6 text-center">
          <p className="kicker text-muted">{id.toUpperCase()} — next phase, after intro &amp; hero approval</p>
        </section>
      ))}
    </>
  )
}