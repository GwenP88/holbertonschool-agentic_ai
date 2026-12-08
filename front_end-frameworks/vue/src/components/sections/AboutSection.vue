<script setup>
import steps from '../../data/steps.js'
import SectionBadge from '../ui/SectionBadge.vue'
import SectionTitle from '../ui/SectionTitle.vue'
</script>

<template>
  <section
    id="about-section"
    class="section-spacing relative flex flex-col justify-center items-center bg-black overflow-hidden pt-24"
  >
    <div class="relative container-page flex flex-col justify-center items-center gap-8 text-center">
      <SectionBadge 
        text="What is Agentic AI?"
      />
      <SectionTitle 
        as="h2"
        title="AI that does more than answer"
        subtitle="It acts with purpose"
        class="max-w-4xl section-title"
        animation="fade-up"
      />  
      <p class="max-w-2xl body-text text-start">
        Agentic AI refers to artificial intelligence systems designed to pursue goals, make decisions, use tools, and adapt their actions across multiple steps. Instead of only responding to a single prompt, an AI agent can break down a task, plan a strategy, execute actions, evaluate results, and continue until the objective is reached.
      </p>
      <div class="mt-8 grid md:grid-cols-[1fr_1.2fr] justify-center items-center gap-8">
        <div class="card-feature flex flex-col justify-center items-start gap-4 text-start">
          <div>
            <h3 class="text-lg font-bold">
              Traditional AI
            </h3>
            <p class="mt-2 text-sm text-muted">
              Responds to direct instructions, generates content, answers questions, or analyzes information within a limited interaction.
            </p>
          </div>
          <div class="w-full h-px bg-border" />
          <div>
            <h3 class="text-lg font-bold text-accent">
              Agentic AI
            </h3>
            <p class="mt-2 text-sm text-muted">
              Understands a goal, chooses actions, uses external tools, follows a plan, and adjusts its behavior based on feedback.
            </p>
          </div>
        </div>
        <div class="relative mt-4">
          <div
            class="absolute left-4 top-4 bottom-4 w-px bg-linear-to-b from-primary to-transparent"
            aria-hidden="true"
          />
          <div class="flex flex-col justify-center items-start gap-6">
            <div
              v-for="step in steps"
              :key="step.number"
              class="relative pl-12 flex flex-col justify-center items-start text-start"
            >
              <div class="absolute left-0 top-0 w-8 h-8 flex justify-center items-center text-xs font-black rounded-full bg-primary glow-primary">
                {{ step.number }}
              </div>
              <h3 class="mt-1 font-bold">
                {{ step.title }}
              </h3>
              <p class="mt-1 text-sm text-secondary">
                {{ step.description }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section> 
</template>
