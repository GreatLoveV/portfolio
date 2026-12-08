import styles from './site.module.css'

/** Link to a project's live site. Sits above stretched card links, so it stays clickable. */
export function LiveLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.liveLink} ink-link ink-link-text`}
    >
      Visit site<span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
