<script>
/** @type {{ title: string, subtitle: string, as: 'h1' | 'h2' | 'h3', animation?: string, className?: string }} */
let { title, subtitle, as, animation, className = ""} = $props()
</script>


<svelte:element this={as} class={className} data-aos={animation}>
  {title}
  <span class='block text-accent'>{subtitle}</span>
</svelte:element>
