<script>
import { FolderCode, Users, Sparkles } from '@lucide/svelte'
import SectionBadge from '../ui/SectionBadge.svelte'
import SectionTitle from '../ui/SectionTitle.svelte'
import Button from '../ui/Button.svelte'
import ContactForm from '../forms/ContactForm.svelte'
</script>

<section id='contact-section' class='section-spacing relative flex flex-col justify-center items-center border-b border-surface overflow-hidden pt-24 pb-24'>
  <div class='absolute inset-0 hero-gradient'></div>
  <div class='absolute inset-0 grid-overlay'></div>
  <div class='absolute inset-x-0 bottom-0 h-48 hero-bottom-fade'></div>
  <div class='absolute inset-0 hero-vignette'></div>
  <div class='relative container-page w-full flex flex-col justify-center items-center gap-8 text-center'>
    <SectionBadge 
      text='Start your AI journey'
    />
    <SectionTitle 
      as='h2'
      title='Ready to Explore'
      subtitle='Agentic AI?'
      className='max-w-4xl hero-title'
    />
    <div class='mt-8 flex flex-col sm:flex-row justify-center items-center gap-4'>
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
    <div class='flex flex-wrap justify-center items-center gap-8 text-sm text-muted'>
      <span class='flex justify-center items-center gap-2'><FolderCode class='w-4 h-4 text-primary'/>Project-based learning</span>
      <span class='flex justify-center items-center gap-2'><Users class='w-4 h-4 text-primary'/>Peer learning environment</span>
      <span class='flex justify-center items-center gap-2'><Sparkles class='w-4 h-4 text-primary'/>AI-powered workflows</span>
    </div>

    <ContactForm />

  </div>
</section>
