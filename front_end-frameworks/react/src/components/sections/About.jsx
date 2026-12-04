import steps from '../../data/steps.js'
import SectionBadge from '../ui/SectionBadge.jsx'
import SectionTitle from '../ui/SectionTitle.jsx'

function About() {
  return (
    <section id='about-section' className='section-spacing relative flex flex-col justify-center items-center bg-black overflow-hidden pt-24'>
      <div className='relative container-page flex flex-col justify-center items-center gap-8 text-center'>
        <SectionBadge 
          text='What is Agentic AI?'
        />
        <SectionTitle 
          as='h2'
          title='AI that does more than answer'
          subtitle='It acts with purpose'
          className='max-w-4xl section-title'
          animation='fade-up'
        />  
        <p className='max-w-2xl body-text text-start'>Agentic AI refers to artificial intelligence systems designed to pursue goals, make decisions, use tools, and adapt their actions across multiple steps. Instead of only responding to a single prompt, an AI agent can break down a task, plan a strategy, execute actions, evaluate results, and continue until the objective is reached.</p>
        <div className='mt-8 grid md:grid-cols-[1fr_1.2fr] justify-center items-center gap-8'>
          <div className='card-feature flex flex-col justify-center items-start gap-4 text-start'>
            <div>
              <h3 className='text-lg font-bold'>Traditional AI</h3>
              <p className='mt-2 text-sm text-muted'>Responds to direct instructions, generates content, answers questions, or analyzes information within a limited interaction.</p>
            </div>
            <div className='w-full h-px bg-border'></div>
            <div>
              <h3 className='text-lg font-bold text-accent'>Agentic AI</h3>
              <p className='mt-2 text-sm text-muted'>Understands a goal, chooses actions, uses external tools, follows a plan, and adjusts its behavior based on feedback.</p>
            </div>
          </div>
          <div className='relative mt-4'>
            <div className='absolute left-4 top-4 bottom-4 w-px bg-linear-to-b from-primary to-transparent' aria-hidden='true'></div>
            <div className='flex flex-col justify-center items-start gap-6'>
              {steps.map((step) => (
              <div key={step.number} className='relative pl-12 flex flex-col justify-center items-start text-start'>
                  <div className='absolute left-0 top-0 w-8 h-8 flex justify-center items-center text-xs font-black rounded-full bg-primary glow-primary'>{step.number}</div>
                  <h3 className='mt-1 font-bold'>{step.title}</h3>
                  <p className='mt-1 text-sm text-secondary'>{step.description}</p>
              </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
