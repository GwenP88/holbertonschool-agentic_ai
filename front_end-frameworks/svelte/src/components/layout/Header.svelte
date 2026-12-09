<script>
// Importe les icônes du menu mobile
import { Menu, X } from '@lucide/svelte'
// Importe le composant du logo
import Brand from '../ui/Brand.svelte'
// Importe le composant du bouton
import Button from '../ui/Button.svelte'
// Initialise l'état réactif du menu mobile à fermé
let isMenuOpen = $state(false)
</script>

<header class='fixed top-0 right-0 left-0 z-50 bg-background/80 border-b border-surface backdrop-blur'>
  <div class='container-page h-14 flex items-center justify-between'>
    <Brand />
    <nav class='flex justify-center items-center gap-8 text-xs text-muted'>
      <ul class={`${isMenuOpen ? 'flex' : 'hidden'} md:flex absolute md:static top-full left-0 right-0 flex-col md:flex-row justify-center items-center gap-4 md:gap-8 bg-background md:bg-transparent p-6 md:p-0 border-b border-surface md:border-0`}>
        <li><a href='#about-section' class='hover:text-foreground transition-colors' onclick={() => isMenuOpen = false}>About</a></li>
        <li><a href='#features-section' class='hover:text-foreground transition-colors' onclick={() => isMenuOpen = false}>Features</a></li>
        <li><a href='#insights-section' class='hover:text-foreground transition-colors' onclick={() => isMenuOpen = false}>Insights</a></li>
        <li><a href='#contact-section' class='hover:text-foreground transition-colors' onclick={() => isMenuOpen = false}>Contact</a></li>
      </ul>
      <Button 
        text='Enroll now'
        href='https://www.holbertonschool.fr/rejoindre-lhippocamp'
        className='whitespace-nowrap'
      />
      <button 
        class='md:hidden cursor-pointer'
        type='button'
        onclick={() => isMenuOpen = !isMenuOpen}
        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isMenuOpen}
      >
      {#if isMenuOpen}
      <X class='w-6 h-6' />
      {:else}
      <Menu class='w-6 h-6' />
      {/if}
      </button>
    </nav>
  </div>
</header>
