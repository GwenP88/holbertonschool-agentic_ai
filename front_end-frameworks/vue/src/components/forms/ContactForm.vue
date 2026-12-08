<script setup>
import { computed, ref } from 'vue'
import { User, AtSign, Mail } from 'lucide-vue-next'
import Button from '../ui/AppButton.vue'
import FormField from './FormField.vue';

const formData = ref({
  name: "",
  email: "",
  message: ""
})
const isSending = ref(false)
const feedback = ref("Please fill all required fields.")
const isNameValid = computed(() => formData.value.name.trim().length >= 2)
const isEmailValid = computed(() => formData.value.email.trim().includes("@") && formData.value.email.trim().includes("."))
const isMessageValid = computed(() => formData.value.message.trim().length >= 10)
const isFormValid = computed(() => isNameValid.value && isEmailValid.value && isMessageValid.value)
const nameHelper = computed(() => isNameValid.value ? "" : "At least 2 characters required.")
const emailHelper = computed(() => isEmailValid.value ? "" : "Please enter a valid email address containing an @ and at least one dot (.).")
const messageHelper = computed(() => isMessageValid.value ? "" : "At least 10 characters required.")

async function handleSubmit() {
  if (!isFormValid.value || isSending.value)
    return

  isSending.value = true
  feedback.value = "Sending message..."

  await new Promise(resolve => setTimeout(resolve, 1500))

  isSending.value = false
  formData.value = { name: "", email: "", message: "" }
  feedback.value = "Message sent successfully!"

  await new Promise(resolve => setTimeout(resolve, 2000))

  feedback.value = "Please fill all required fields."
}
</script>

<template>
  <form
    class="w-full max-w-2xl mt-8 p-8 flex flex-col justify-center items-center gap-8 text-start rounded-3xl border border-border bg-background/80 backdrop-blur shadow-2xl shadow-background/40"
    @submit.prevent="handleSubmit"
  >
    <FormField 
      v-model:value="formData.name"
      name="name"
      label="Full name"
      :icon="User"
      placeholder="Your full name..."
      :is-valid="isNameValid"
      :helper="nameHelper"
    />
    <FormField
      v-model:value="formData.email"
      name="email"
      label="Email"
      :icon="AtSign"
      type="email"
      placeholder="you@example.com"
      :is-valid="isEmailValid"
      :helper="emailHelper"
    />
    <FormField
      v-model:value="formData.message"
      name="message"
      label="Message"
      :icon="Mail"
      type="textarea"
      placeholder="Tell us about your project or learning goals!"
      :is-valid="isMessageValid"
      :helper="messageHelper"
    />
    <Button
      type="submit"
      class="w-full disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-primary"
      :disabled="!isFormValid || isSending"
      :text="isSending ? 'Sending...' : 'Send message'"
    />
    <p
      class="min-h-5 text-sm text-muted transition"
      aria-live="polite"
    >
      {{ feedback }}
    </p>
  </form>
</template>
