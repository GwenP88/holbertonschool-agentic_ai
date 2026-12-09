<script>
// Déclare la prop obligatoire contenant le texte du badge
/** @type {{ text: string }} */
let { text } = $props()
</script>

<p class='eyebrow flex items-center justify-center gap-2'>
  <span class='block text-[8px]'>✦</span>
  {text}
  <span class='block text-[8px]'>✦</span>
</p>
