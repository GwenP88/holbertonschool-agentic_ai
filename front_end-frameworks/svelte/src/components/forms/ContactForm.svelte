<script>
import { User, AtSign, Mail } from '@lucide/svelte'
import Button from '../ui/Button.svelte'
import FormField from './FormField.svelte';

let formData = $state({
  name: "",
  email: "",
  message: ""
})
let isSending = $state(false)
let feedback = $state("Please fill all required fields.")

let isNameValid = $derived(formData.name.trim().length >= 2)
let isEmailValid = $derived(formData.email.trim().includes("@") && formData.email.trim().includes("."))
let isMessageValid = $derived(formData.message.trim().length >= 10)
let isFormValid = $derived(isNameValid && isEmailValid && isMessageValid)
let nameHelper = $derived(isNameValid ? "" : "At least 2 characters required.")
let emailHelper = $derived(isEmailValid? "" : "Please enter a valid email address containing an @ and at least one dot (.).")
let messageHelper = $derived(isMessageValid? "" : "At least 10 characters required.")

/** @param {SubmitEvent} event */
async function handleSubmit(event) {
  event.preventDefault()

  if (!isFormValid || isSending)
    return

  isSending = true
  feedback = "Sending message..."

  await new Promise(resolve => setTimeout(resolve, 1500))

  isSending = false
  formData = { name: "", email: "", message: "" }
  feedback = "Message sent successfully!"

  await new Promise(resolve => setTimeout(resolve, 2000))

  feedback = "Please fill all required fields."
}
</script>

<form class='w-full max-w-2xl mt-8 p-8 flex flex-col justify-center items-center gap-8 text-start rounded-3xl border border-border bg-background/80 backdrop-blur shadow-2xl shadow-background/40' onsubmit={handleSubmit}>

  <FormField
    name='name'
    label='Full name'
    icon={User}
    placeholder='Your full name...'
    bind:value={formData.name}
    isValid={isNameValid}
    helper={nameHelper}
  />
  <FormField
    name='email'
    label='Email'
    icon={AtSign}
    type='email'
    placeholder='you@example.com'
    bind:value={formData.email}
    isValid={isEmailValid}
    helper={emailHelper}
  />
  <FormField
    name='message'
    label='Message'
    icon={Mail}
    type='textarea'
    placeholder='Tell us about your project or learning goals!'
    bind:value={formData.message}
    isValid={isMessageValid}
    helper={messageHelper}
  />

  <Button
    type='submit'
    className='w-full disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-primary'
    disabled={!isFormValid || isSending}
    text={isSending ? 'Sending...' : 'Send message'}
  />
  <p class='min-h-5 text-sm text-muted transition' aria-live='polite'>{feedback}</p>

</form>
