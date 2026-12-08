<script setup>
import { onMounted } from 'vue'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Header from './components/layout/AppHeader.vue'
import Hero from './components/sections/HeroSection.vue'
import About from './components/sections/AboutSection.vue'
import Features from './components/sections/FeaturesSection.vue'
import Insights from './components/sections/InsightsSection.vue'
import Contact from './components/sections/ContactSection.vue'
import Footer from './components/layout/AppFooter.vue'

onMounted(() => {
  AOS.init({
    duration: 800,
    once: true,
    offset: 80,
  });
})
</script>

<template>
  <Header />
  <main>
    <Hero />
    <About />
    <Features />
    <Insights />
    <Contact />
  </main>
  <Footer />  
</template>
