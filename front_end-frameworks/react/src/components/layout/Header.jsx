import Brand from '../ui/Brand.jsx'
import Button from '../ui/Button.jsx'

function Header() {
  return (
    <header className='fixed top-0 right-0 left-0 z-50 bg-background/80 border-b border-surface backdrop-blur'>
      <div className='container-page h-14 flex items-center justify-between'>
        <Brand />
        <nav className='flex justify-center items-center gap-8 text-xs text-muted'>
          <ul className='hidden md:flex justify-center items-center gap-8'>
            <li><a href='#about-section' className='hover:text-foreground transition-colors'>About</a></li>
            <li><a href='#features-section' className='hover:text-foreground transition-colors'>Features</a></li>
            <li><a href='#insights-section' className='hover:text-foreground transition-colors'>Insights</a></li>
            <li><a href='#contact-section' className='hover:text-foreground transition-colors'>Contact</a></li>
          </ul>
          <Button 
            text='Enroll now'
            href='https://www.holbertonschool.fr/rejoindre-lhippocamp'
            className='whitespace-nowrap'
          />
        </nav>
      </div>
    </header>
  )
}

export default Header
