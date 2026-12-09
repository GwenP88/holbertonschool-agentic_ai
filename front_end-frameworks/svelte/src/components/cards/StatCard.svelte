<script>
/** @type {{ value: string, label: string }} */
let { value, label } = $props()
</script>

<div class='card-stat'>
  <strong class='block text-3xl min-[375px]:text-4xl font-black text-accent'>{value}</strong>
  <span class='block mt-1 text-xs text-muted'>{label}</span>
</div>
