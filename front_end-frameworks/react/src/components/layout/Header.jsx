import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Brand from '../ui/Brand.jsx'
import Button from '../ui/Button.jsx'



function Header() {

  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className='fixed top-0 right-0 left-0 z-50 bg-background/80 border-b border-surface backdrop-blur'>
      <div className='container-page h-14 flex items-center justify-between'>
        <Brand />
        <nav className='flex justify-center items-center gap-8 text-xs text-muted'>
          <ul className={`${isMenuOpen ? 'flex' : 'hidden'} md:flex absolute md:static top-full left-0 right-0 flex-col md:flex-row justify-center items-center gap-4 md:gap-8 bg-background md:bg-transparent p-6 md:p-0 border-b border-surface md:border-0`}>
            <li><a href='#about-section' className='hover:text-foreground transition-colors' onClick={() => setIsMenuOpen(false)}>About</a></li>
            <li><a href='#features-section' className='hover:text-foreground transition-colors' onClick={() => setIsMenuOpen(false)}>Features</a></li>
            <li><a href='#insights-section' className='hover:text-foreground transition-colors' onClick={() => setIsMenuOpen(false)}>Insights</a></li>
            <li><a href='#contact-section' className='hover:text-foreground transition-colors' onClick={() => setIsMenuOpen(false)}>Contact</a></li>
          </ul>
          <Button 
            text='Enroll now'
            href='https://www.holbertonschool.fr/rejoindre-lhippocamp'
            className='whitespace-nowrap'
          />
          <button 
            className='md:hidden cursor-pointer'
            type='button'
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className='w-6 h-6' /> : <Menu className='w-6 h-6' />}
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Header
