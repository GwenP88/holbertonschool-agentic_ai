<script setup>
import { FolderCode, Users, Sparkles } from 'lucide-vue-next'
import SectionBadge from '../ui/SectionBadge.vue'
import SectionTitle from '../ui/SectionTitle.vue'
import Button from '../ui/AppButton.vue'
import ContactForm from '../forms/ContactForm.vue'
</script>

<template>
  <section
    id="contact-section"
    class="section-spacing relative flex flex-col justify-center items-center border-b border-surface overflow-hidden pt-24 pb-24"
  >
    <div class="absolute inset-0 hero-gradient" />
    <div class="absolute inset-0 grid-overlay" />
    <div class="absolute inset-x-0 bottom-0 h-48 hero-bottom-fade" />
    <div class="absolute inset-0 hero-vignette" />
    <div class="relative container-page w-full flex flex-col justify-center items-center gap-8 text-center">
      <SectionBadge 
        text="Start your AI journey"
      />
      <SectionTitle 
        as="h2"
        title="Ready to Explore"
        subtitle="Agentic AI?"
        class="max-w-4xl hero-title"
      />
      <div class="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
        <Button
          href="https://www.holbertonschool.fr/rejoindre-lhippocamp"
          text="Enroll at Holberton School →"
        />
        <Button
          href="https://www.holbertonschool.fr/admission"
          variant="secondary"
          text="Need more information?"
        />
      </div>
      <div class="flex flex-wrap justify-center items-center gap-8 text-sm text-muted">
        <span class="flex justify-center items-center gap-2"><FolderCode class="w-4 h-4 text-primary" />Project-based learning</span>
        <span class="flex justify-center items-center gap-2"><Users class="w-4 h-4 text-primary" />Peer learning environment</span>
        <span class="flex justify-center items-center gap-2"><Sparkles class="w-4 h-4 text-primary" />AI-powered workflows</span>
      </div>
      <ContactForm />
    </div>
  </section>
</template>
