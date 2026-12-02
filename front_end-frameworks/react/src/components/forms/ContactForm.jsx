import { useState } from 'react';
import { User, AtSign, Mail } from 'lucide-react'
import Button from '../ui/Button.jsx'
import FormField from './FormField.jsx';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email:'',
    message:''
  })
  const [isSending, setIsSending] = useState(false)
  const [feedback, setFeedback] = useState('Please fill all required fields.')

  const isNameValid = formData.name.trim().length >= 2
  const isEmailValid = formData.email.trim().includes('@') && formData.email.trim().includes('.')
  const isMessageValid = formData.message.trim().length >= 10
  const isFormValid = isNameValid && isEmailValid && isMessageValid

  const nameHelper = isNameValid ? '' : 'At least 2 characters required.'
  const emailHelper = isEmailValid ? '' : 'Please enter a valid email address containing an @ and at least one dot (.).'
  const messageHelper = isMessageValid ? '' : 'At least 10 characters required.'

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

    await new Promise(resolve => setTimeout(resolve, 2000))

    setFeedback('Please fill all required fields.')
  }

  return(
    <form className='w-full max-w-2xl mt-8 p-8 flex flex-col justify-center items-center gap-8 text-start rounded-3xl border border-border bg-background/80 backdrop-blur shadow-2xl shadow-background/40' onSubmit={handleSubmit}>

      <FormField
        name='name'
        label='Full name'
        icon={User}
        placeholder='Your full name...'
        value={formData.name}
        onChange={handleChange}
        isValid={isNameValid}
        helper={nameHelper}
      />
      <FormField
        name='email'
        label='Email'
        icon={AtSign}
        type='email'
        placeholder='you@example.com'
        value={formData.email}
        onChange={handleChange}
        isValid={isEmailValid}
        helper={emailHelper}
      />
      <FormField
        name='message'
        label='Message'
        icon={Mail}
        type='textarea'
        placeholder='Tell us about your project or learning goals!'
        value={formData.message}
        onChange={handleChange}
        isValid={isMessageValid}
        helper={messageHelper}
      />

      <Button
        type='submit'
        className='w-full disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-primary'
        disabled={!isFormValid || isSending}
        text={isSending ? 'Sending...' : 'Send message'}
      />
      <p className='min-h-5 text-sm text-muted transition' aria-live='polite'>{feedback}</p>

    </form>
  )
}

export default ContactForm
