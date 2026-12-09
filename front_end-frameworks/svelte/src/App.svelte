<script>
import { onMount } from 'svelte'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Header from './components/layout/Header.svelte'
import Hero from './components/sections/Hero.svelte'
import About from './components/sections/About.svelte'
import Features from './components/sections/Features.svelte'
import Insights from './components/sections/Insights.svelte'
import Contact from './components/sections/Contact.svelte'
import Footer from './components/layout/Footer.svelte'

onMount(() => {
  AOS.init({
    duration: 800,
    once: true,
    offset: 80,
  });
})
</script>

<Header />
<main>
  <Hero />
  <About />
  <Features />
  <Insights />
  <Contact />
</main>
<Footer />
