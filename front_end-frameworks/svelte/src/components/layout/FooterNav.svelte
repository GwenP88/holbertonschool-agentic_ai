<script>
/** @type {{ title: string, links:{label: string, href: string, external?: boolean} [] }} */
let { title, links } = $props()
</script>

<div>
  <h3 class='mb-4 text-sm font-bold'>{title}</h3>
  <ul class='text-xs text-muted flex flex-col justify-start items-start gap-2'>
  {#each links as link (link.label)}
    <li>
      <a 
        href={link.href} 
        class='hover:text-foreground' 
        target={link.external ? '_blank' : undefined}
        rel={link.external ?'noopener noreferrer' : undefined}
      >{link.label}</a>
    </li>
    {/each}
  </ul>
</div>
