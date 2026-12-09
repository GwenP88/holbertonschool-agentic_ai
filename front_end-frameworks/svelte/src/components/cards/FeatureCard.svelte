<script>
/** @type {{ icon: import('svelte').Component, title: string, description: string, delay: number }} */
let { icon: Icon, title, description, delay } = $props()

</script>

<article class='card-feature flex flex-col justify-start items-start gap-4 text-start' data-aos='fade-up' data-aos-delay={delay}>
  <div class='w-8 h-8 icon-container'>
    <Icon class='w-5 h-5'/>
  </div>
  <h3 class='text-sm font-bold'>{title}</h3>
  <p class='-mt-3 text-sm text-muted'>{description}</p>
</article>
