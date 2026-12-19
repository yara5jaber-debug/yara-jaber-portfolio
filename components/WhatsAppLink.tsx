type Props = { href: string; label: string; newTab: string; className: string }

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" className="shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" />
      <path d="M8.4 7.7c.4-.4.9-.3 1.1.2l.9 1.8c.1.3 0 .5-.3.8l-.5.5c.7 1.4 1.8 2.5 3.3 3.2l.6-.7c.2-.3.5-.4.8-.2l1.8.8c.4.2.6.6.3 1-.4.9-1.2 1.3-2.1 1.2-3.5-.6-6.3-3.5-6.9-6.8-.1-.7.3-1.4 1-1.8Z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function WhatsAppLink({ href, label, newTab, className }: Props) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      <span className="inline-flex items-center gap-2">
        <WhatsAppIcon />
        <span>{label}</span>
      </span>
      <span className="sr-only"> {newTab}</span>
    </a>
  )
}
