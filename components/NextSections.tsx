// TEMPORARY: anchor targets so every nav link and "next section" link works while sections are still deferred.
// Delete an id from the list in app/page.tsx once its real section is built (Experience is deferred).
export default function NextSections({ ids }: { ids: string[] }) {
  return (
    <>
      {ids.map((id) => (
        <section key={id} id={id} className="flex min-h-[40svh] items-center justify-center border-t border-dashed border-line px-6 text-center">
          <p className="kicker text-muted">{id.toUpperCase()} — next phase</p>
        </section>
      ))}
    </>
  )
}