<script setup>
import Brand from '../ui/AppBrand.vue'
import SocialLink from '../ui/SocialLink.vue'
import FooterNav from './FooterNav.vue'
import fNavigations from '../../data/footerNav.js'
import Instagram from '../../assets/icons/instagram.svg'
import TikTok from '../../assets/icons/tiktok.svg'
import TwitterX from '../../assets/icons/twitter-x.svg'
import YouTube from '../../assets/icons/youtube.svg'

const currentYear = new Date().getFullYear()

</script>

<template>
  <footer class="bg-black px-6">
    <div class="max-w-6xl mx-auto pt-24 pb-12 grid md:grid-cols-5 gap-8">
      <div class="md:col-span-2 flex flex-col justify-start items-start gap-4">
        <Brand />
        <p class="text-xs text-muted">
          Explore the future of development with Agentic AI.
        </p>
        <div class="flex justify-start items-center gap-2">
          <SocialLink
            href="https://www.instagram.com/holbertonfrance/"
            label="Instagram"
            :icon="Instagram"
          />
          <SocialLink
            href="https://www.tiktok.com/@holbertonfrance"
            label="TikTok"
            :icon="TikTok"
          />
          <SocialLink
            href="https://x.com/HolbertonFRA"
            label="X"
            :icon="TwitterX"
          />
          <SocialLink
            href="https://www.youtube.com/@HolbertonFrance"
            label="YouTube"
            :icon="YouTube"
          />
        </div>
      </div>
      <FooterNav
        v-for="navigation in fNavigations"
        :key="navigation.title"
        :title="navigation.title"
        :links="navigation.links"
      />
    </div>
    <div class="max-w-6xl mx-auto pt-6 pb-24 flex flex-col md:flex-row justify-center md:justify-between items-start md:items-center text-xs text-muted border-t border-surface">
      <p>
        © {{ currentYear }} ✦ <a
          href="https://github.com/GwenP88"
          class="hover:text-foreground"
          target="_blank"
          rel="noopener noreferrer"
        >Gwen Pichot</a>
      </p>
      <p>Built for the Holberton School Front-end Frameworks curriculum.</p>
    </div>
  </footer>
</template>
