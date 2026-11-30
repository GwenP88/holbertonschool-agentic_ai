import { BrainCircuit } from 'lucide-react'

function Header() {
  return (
    <header className='fixed top-0 right-0 left-0 z-50 bg-background/80 border-b border-surface backdrop-blur'>
      <div className='container-page h-14 flex items-center justify-between'>
        <a href='#top' className='flex items-center gap-2 justify-center'>
          <div className='w-7 h-7 icon-container'>
            <BrainCircuit className='w-4 h-4' aria-hidden='true' />
          </div>
          <span className='text-sm font-bold whitespace-nowrap'>Agentic AI</span>
        </a>
        <nav className='flex justify-center items-center gap-8 text-xs text-muted'>
          <ul className='hidden md:flex justify-center items-center gap-8'>
            <li><a href='#about-section' className='hover:text-foreground transition-colors'>About</a></li>
            <li><a href='#features-section' className='hover:text-foreground transition-colors'>Features</a></li>
            <li><a href='#insights-section' className='hover:text-foreground transition-colors'>Insights</a></li>
            <li><a href='#contact-section' className='hover:text-foreground transition-colors'>Contact</a></li>
          </ul>
          <a href='https://www.holbertonschool.fr/rejoindre-lhippocamp' target='_blank' rel='noopener noreferrer' className='btn-primary text-on-primary transition shadow-primary/30 whitespace-nowrap'>Enroll now</a>
        </nav>
      </div>
    </header>
  )
}

export default Header
