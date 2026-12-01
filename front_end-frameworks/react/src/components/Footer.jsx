import { BrainCircuit } from 'lucide-react'

function Footer() {

  const currentYear = new Date().getFullYear()

  return (
    <footer className='bg-black px-6'>
      <div className='max-w-6xl mx-auto pt-24 pb-12 grid md:grid-cols-5 gap-8'>
        <div className='md:col-span-2 flex flex-col justify-start items-start gap-4'>
          <a href='#top' className='flex justify-center items-center gap-2'>
            <div className='w-7 h-7 icon-container'>
              <BrainCircuit className='w-4 h-4' aria-hidden='true' />
            </div>
            <span className='text-sm font-bold'>Agentic AI</span>
          </a>
          <p className='text-xs text-muted'>Explore the future of development with Agentic AI.</p>
          <div className='flex justify-start items-center gap-2'>
            <a href='https://www.instagram.com/holbertonfrance/' className='w-8 h-8 flex justify-center items-center rounded-md border border-border bg-background hover:bg-primary shadow-surface hover:shadow-primary/40 transition' target='_blank' rel='noopener noreferrer' aria-label='Instagram'><i className='bi bi-instagram'></i></a>
            <a href='https://www.tiktok.com/@holbertonfrance' className='w-8 h-8 flex justify-center items-center rounded-md border border-border bg-background hover:bg-primary shadow-surface hover:shadow-primary/40 transition' target='_blank' rel='noopener noreferrer' aria-label='TikTok'><i className='bi bi-tiktok'></i></a>
            <a href='https://x.com/HolbertonFRA' className='w-8 h-8 flex justify-center items-center rounded-md border border-border bg-background hover:bg-primary shadow-surface hover:shadow-primary/40 transition' target='_blank' rel='noopener noreferrer' aria-label='X'><i className='bi bi-twitter-x'></i></a>
            <a href='https://www.youtube.com/@HolbertonFrance' className='w-8 h-8 flex justify-center items-center rounded-md border border-border bg-background hover:bg-primary shadow-surface hover:shadow-primary/40 transition' target='_blank' rel='noopener noreferrer' aria-label='YouTube'><i className='bi bi-youtube'></i></a>
          </div>
        </div>
        <div>
          <h3 className='mb-4 text-sm font-bold'>Navigation</h3>
          <ul className='text-xs text-muted flex flex-col justify-start items-start gap-2'>
            <li><a href='#hero-section' className='hover:text-foreground'>Hero section</a></li>
            <li><a href='#about-section' className='hover:text-foreground'>About</a></li>
            <li><a href='#features-section' className='hover:text-foreground'>Features</a></li>
            <li><a href='#insights-section' className='hover:text-foreground'>Insights</a></li>
            <li><a href='#contact-section' className='hover:text-foreground'>Contact</a></li>           
          </ul>
        </div>
        <div>
          <h3 className='mb-4 text-sm font-bold'>Holberton School</h3>
          <ul className='text-xs text-muted flex flex-col justify-start items-start gap-2'>
            <li><a href='https://www.holbertonschool.fr/' className='hover:text-foreground' target='_blank' rel='noopener noreferrer'>About</a></li>
            <li><a href='https://www.holbertonschool.fr/methodologie' className='hover:text-foreground' target='_blank' rel='noopener noreferrer'>Methodology</a></li>
            <li><a href='https://www.holbertonschool.fr/a-propos' className='hover:text-foreground' target='_blank' rel='noopener noreferrer'>Story</a></li>
            <li><a href='https://www.holbertonschool.fr/' className='hover:text-foreground' target='_blank' rel='noopener noreferrer'>Agenda</a></li>           
          </ul>
        </div>
        <div>
          <h3 className='mb-4 text-sm font-bold'>Curriculum</h3>
          <ul className='text-xs text-muted flex flex-col justify-start items-start gap-2'>
            <li><a href='https://www.holbertonschool.fr/programme/bachelor-ai-augmented-software-engineering' className='hover:text-foreground' target='_blank' rel='noopener noreferrer'>Bachelor</a></li>
            <li><a href='https://www.holbertonschool.fr/programme/bachelor-ai-augmented-software-engineering#programme' className='hover:text-foreground' target='_blank' rel='noopener noreferrer'>Program</a></li>         
          </ul>
        </div>
      </div>
      <div className='max-w-6xl mx-auto pt-6 pb-24 flex flex-col md:flex-row justify-center md:justify-between items-start md:items-center text-xs text-muted border-t border-surface'>
        <p>© {currentYear} ✦ <a href='https://github.com/GwenP88' className='hover:text-foreground' target='_blank' rel='noopener noreferrer'>Gwen Pichot</a></p>
        <p>Built for the Holberton School Front-end Frameworks curriculum.</p>
      </div>
    </footer>
    
  )
}

export default Footer
