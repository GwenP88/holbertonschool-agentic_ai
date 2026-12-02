function SocialLink ({ href, label, icon }) {
  return(
    <a href={href} aria-label={label} target='_blank' rel='noopener noreferrer' className="w-8 h-8 flex justify-center items-center rounded-md border border-border bg-background hover:bg-primary shadow-surface hover:shadow-primary/40 transition">
      <i className={icon}></i>
    </a>
  )
}

export default SocialLink
