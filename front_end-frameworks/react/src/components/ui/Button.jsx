function Button({ text, href, variant = 'primary', className = '', type = 'button', disabled = false }) {
  const buttonClasses = variant === 'primary' ? 'btn-primary text-on-primary transition shadow-primary/30' : 'btn-secondary text-on-primary transition shadow-lg shadow-background/40'

  if (href) {
    return <a href={href} className={`${buttonClasses} ${className}`} target='_blank' rel='noopener noreferrer'>{text}</a>
  }
  return <button type={type} disabled={disabled} className={`${buttonClasses} ${className}`}>{text}</button>
}

export default Button
