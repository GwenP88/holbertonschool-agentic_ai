function Hero() {
  return (
    <section id='hero-section' className='section-hero relative flex flex-col justify-center items-center border-b border-surface bg-background overflow-hidden'>
      <div className='absolute inset-0 hero-gradient' aria-hidden='true'></div>
      <div className='absolute inset-0 grid-overlay' aria-hidden='true'></div>
      <div className='absolute inset-x-0 bottom-0 h-48 hero-bottom-fade' aria-hidden='true'></div>
      <div className='absolute inset-0 hero-vignette' aria-hidden='true'></div>
      <div className='relative container-page flex flex-col justify-center items-center gap-8 text-center'>
        <p className='eyebrow flex items-center justify-center gap-2'><span className='block text-[8px]'>✦</span>The future of coding<span className='block text-[8px]'>✦</span></p>
        <h1 className='hero-title'>Build smarter workflows<span className='block text-accent'>with Agentic AI</span></h1>
        <p className='max-w-2xl body-text'>Create autonomous AI agents that think, plan, and execute complex tasks. Transform your business with intelligent automation.</p>
        <div className='mt-8 flex flex-col sm:flex-row justify-center items-center gap-4'>
          <a href='https://www.holbertonschool.fr/' className='text-on-primary transition btn-primary shadow-primary/30' target='_blank' rel='noopener noreferrer'>Start learning with Holberton School →</a>
          <a href='https://www.holbertonschool.fr/methodologie' className='text-on-primary transition btn-secondary shadow-lg shadow-background/40' target='_blank' rel='noopener noreferrer'>Methodology</a>
        </div>
        <div className='w-full max-w-4xl mt-8 grid-statistics'>
          <div className='card-stat'>
            <strong className='block text-4xl font-black text-accent'>10K+</strong>
            <span className='block mt-1 text-xs text-muted'>Active agents</span>
          </div>
          <div className='card-stat'>
            <strong className='block text-4xl font-black text-accent'>99.9%</strong>
            <span className='block mt-1 text-xs text-muted'>Uptime</span>
          </div>
          <div className='card-stat'>
            <strong className='block text-4xl font-black text-accent'>50M+</strong>
            <span className='block mt-1 text-xs text-muted'>Tasks automated</span>
          </div>
          <div className='card-stat'>
            <strong className='block text-4xl font-black text-accent'>24/7</strong>
            <span className='block mt-1 text-xs text-muted'>Support</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
