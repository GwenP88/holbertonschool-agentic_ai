import { FolderCode, Users, Sparkles } from 'lucide-react'
import SectionBadge from '../ui/SectionBadge.jsx'
import SectionTitle from '../ui/SectionTitle.jsx'
import Button from '../ui/Button.jsx'
import ContactForm from '../forms/ContactForm.jsx'

function Contact() {

  return (
    <section id='contact-section' className='section-spacing relative flex flex-col justify-center items-center border-b border-surface overflow-hidden pt-24 pb-24'>
      <div className='absolute inset-0 hero-gradient'></div>
      <div className='absolute inset-0 grid-overlay'></div>
      <div className='absolute inset-x-0 bottom-0 h-48 hero-bottom-fade'></div>
      <div className='absolute inset-0 hero-vignette'></div>
      <div className='relative container-page w-full flex flex-col justify-center items-center gap-8 text-center'>
        <SectionBadge 
          text='Start your AI journey'
        />
        <SectionTitle 
          as='h2'
          title='Ready to Explore'
          subtitle='Agentic AI?'
          className='max-w-4xl hero-title'
        />
        <div className='mt-8 flex flex-col sm:flex-row justify-center items-center gap-4'>
          <Button
            href='https://www.holbertonschool.fr/rejoindre-lhippocamp'
            text='Enroll at Holberton School →'
          />
          <Button
            href='https://www.holbertonschool.fr/admission'
            variant='secondary'
            text='Need more information?'
          />
        </div>
        <div className='flex flex-wrap justify-center items-center gap-8 text-sm text-muted'>
          <span className='flex justify-center items-center gap-2'><FolderCode className='w-4 h-4 text-primary'/>Project-based learning</span>
          <span className='flex justify-center items-center gap-2'><Users className='w-4 h-4 text-primary'/>Peer learning environment</span>
          <span className='flex justify-center items-center gap-2'><Sparkles className='w-4 h-4 text-primary'/>AI-powered workflows</span>
        </div>

        <ContactForm />

      </div>
    </section>
  )
}

export default Contact
