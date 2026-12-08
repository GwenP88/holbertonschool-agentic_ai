<script setup>
import StatCard from '../cards/StatCard.vue'
import SectionBadge from '../ui/SectionBadge.vue'
import SectionTitle from '../ui/SectionTitle.vue'
import Button from '../ui/AppButton.vue'
</script>

<template>
  <section
    id="hero-section"
    class="section-hero relative flex flex-col justify-center items-center border-b border-surface bg-background overflow-hidden"
  >
    <div
      class="absolute inset-0 hero-gradient"
      aria-hidden="true"
    />
    <div
      class="absolute inset-0 grid-overlay"
      aria-hidden="true"
    />
    <div
      class="absolute inset-x-0 bottom-0 h-48 hero-bottom-fade"
      aria-hidden="true"
    />
    <div
      class="absolute inset-0 hero-vignette"
      aria-hidden="true"
    />
    <div class="relative container-page flex flex-col justify-center items-center gap-8 text-center">
      <SectionBadge 
        text="The future of coding"
      />
      <SectionTitle 
        as="h1"
        title="Build smarter workflows"
        subtitle="with Agentic AI"
        class="hero-title"
      /> 
      <p class="max-w-2xl body-text">
        Create autonomous AI agents that think, plan, and execute complex tasks. Transform your business with intelligent automation.
      </p>
      <div class="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
        <Button
          href="https://www.holbertonschool.fr/"
          text="Start learning with Holberton School →"
        />
        <Button
          href="https://www.holbertonschool.fr/methodologie"
          variant="secondary"
          text="Methodology"
        />
      </div>
      <div class="w-full max-w-4xl mt-8 grid-statistics">
        <StatCard 
          value="10K+"
          label="Active agents"
        />
        <StatCard 
          value="99.9%"
          label="Uptime"
        />
        <StatCard 
          value="50M+"
          label="Tasks automated"
        />
        <StatCard 
          value="24/7"
          label="Support"
        />
      </div>
    </div>
  </section>  
</template>
