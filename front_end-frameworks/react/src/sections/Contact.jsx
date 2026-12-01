import { useState } from 'react'
import { FolderCode, Users, Sparkles, User, AtSign, Mail} from 'lucide-react'

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email:"",
    message:""
  })
  const [isSending, setIsSending] = useState(false)
  const [feedback, setFeedback] = useState("Please fill all required fields.")

  const isNameValid = formData.name.trim().length >= 2
  const isEmailValid = formData.email.trim().includes('@') && formData.email.trim().includes('.')
  const isMessageValid = formData.message.trim().length >= 10
  const isFormValid = isNameValid && isEmailValid && isMessageValid

  function handleChange(event) {
    const { name, value } = event.target

    setFormData(previous => ({
      ...previous,
      [name]: value
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (!isFormValid || isSending)
      return

    setIsSending(true)
    setFeedback('Sending message...')

    await new Promise(resolve => setTimeout(resolve, 1500))

    setIsSending(false)
    setFormData({ name: '', email: '', message: '' })
    setFeedback('Message sent successfully!')

    await new Promise(resolve => setTimeout(resolve, 3000))

    setFeedback('Please fill all required fields.')
  }

  return (
    <section id='contact-section' className='section-spacing relative flex flex-col justify-center items-center border-b border-surface overflow-hidden'>
      <div className='absolute inset-0 hero-gradient'></div>
      <div className='absolute inset-0 grid-overlay'></div>
      <div className='absolute inset-x-0 bottom-0 h-48 hero-bottom-fade'></div>
      <div className='absolute inset-0 hero-vignette'></div>
      <div className='relative container-page w-full flex flex-col justify-center items-center gap-8 text-center'>
        <p className='eyebrow flex items-center justify-center gap-2'><span className='block text-[8px]'>✦</span>Start your AI journey<span className='block text-[8px]'>✦</span></p>
        <h2 className='max-w-4xl hero-title'>Ready to Explore<span className='block text-accent'>Agentic AI?</span></h2>
        <div className='mt-8 flex flex-col sm:flex-row justify-center items-center gap-4'>
          <a href='https://www.holbertonschool.fr/rejoindre-lhippocamp' className='text-on-primary transition btn-primary shadow-primary/30' target='_blank' rel='noopener noreferrer'>Enroll at Holberton School →</a>
          <a href='https://www.holbertonschool.fr/admission' className='text-on-primary transition btn-secondary shadow-lg shadow-background/40' target='_blank' rel='noopener noreferrer'>Need more information?</a>
        </div>
        <div className='flex flex-wrap justify-center items-center gap-8 text-sm text-muted'>
          <span className='flex justify-center items-center gap-2'><FolderCode className='w-4 h-4 text-primary'/>Project-based learning</span>
          <span className='flex justify-center items-center gap-2'><Users className='w-4 h-4 text-primary'/>Peer learning environment</span>
          <span className='flex justify-center items-center gap-2'><Sparkles className='w-4 h-4 text-primary'/>AI-powered workflows</span>
        </div>

        <form className='w-full max-w-2xl mt-8 p-8 flex flex-col justify-center items-center gap-8 text-start rounded-3xl border border-border bg-background/80 backdrop-blur shadow-2xl shadow-background/40' onSubmit={handleSubmit}>
          <div className='w-full flex flex-col gap-2'>
            <label htmlFor='name' className='ms-2 flex justify-start items-center gap-2 text-sm font-semibold'><User className='w-4 h-4 text-primary'/>Full name</label>
            <input type='text' id='name' name='name' required autoComplete='off' placeholder='Your full name...' value={formData.name} onChange={handleChange} className={`form-input text-sm shadow-surface transition ${isNameValid ? 'focus:border-primary' : 'focus:border-red-500'}`} />
          </div>
          <div className='w-full flex flex-col gap-2'>
            <label htmlFor='email' className='ms-2 flex justify-start items-center gap-2 text-sm font-semibold'><AtSign className='w-4 h-4 text-primary'/>Email</label>
            <input type='email' id='email' name='email' required autoComplete='off' placeholder='you@example.com' value={formData.email} onChange={handleChange} className={`form-input text-sm shadow-surface transition ${isEmailValid ? 'focus:border-primary' : 'focus:border-red-500'}`} />
          </div>
          <div className='w-full flex flex-col gap-2'>
            <label htmlFor='message' className='ms-2 flex justify-start items-center gap-2 text-sm font-semibold'><Mail className='w-4 h-4 text-primary'/>Message</label>
            <textarea name='message' id='message' required autoComplete='off' placeholder='Tell us about your project or learning goals!' value={formData.message} onChange={handleChange} className={`form-input text-sm shadow-surface transition min-h-32 resize-none ${isMessageValid ? 'focus:border-primary' : 'focus:border-red-500'}`}></textarea>
          </div>
          <button type='submit' className='w-full btn-primary text-foreground transition disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-primary' disabled={!isFormValid || isSending}>{isSending ? 'Sending...' : 'Send message'}</button>
          <p className='min-h-5 text-sm text-muted transition' aria-live="polite">{feedback}</p>

        </form>

      </div>
    </section>
  )
}

export default Contact
