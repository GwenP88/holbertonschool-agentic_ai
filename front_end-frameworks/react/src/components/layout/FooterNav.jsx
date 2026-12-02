function FooterNav({ title, links }) {
  return (
    <div>
      <h3 className='mb-4 text-sm font-bold'>{title}</h3>
      <ul className='text-xs text-muted flex flex-col justify-start items-start gap-2'>
        {links.map((link) => (
            <li key={link.label}>
              <a 
                href={link.href} 
                className='hover:text-foreground' 
                target={link.external ? '_blank' : undefined}
                rel={link.external ?'noopener noreferrer' : undefined}
              >{link.label}</a>
            </li>
          ))}        
      </ul>
    </div>
  )
}

export default FooterNav
