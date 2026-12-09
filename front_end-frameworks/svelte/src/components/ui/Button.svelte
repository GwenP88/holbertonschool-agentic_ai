<script>
// Déclare les propriétés du bouton et leurs valeurs par défaut
/** @type {{ text: string, href?: string, variant?: string, type?: 'button' | 'submit' | 'reset', disabled?: boolean, className?: string }} */
let { text, href, variant = 'primary', type = 'button', disabled = false, className = "" } = $props()

// Calcule les classes CSS selon la variante du bouton
let buttonClasses = $derived(variant === "primary" ? "btn-primary text-on-primary transition shadow-primary/30" : "btn-secondary text-on-primary transition shadow-lg shadow-background/40")
</script>

{#if href}
  <a href={href} class={`${buttonClasses} ${className}`} target='_blank' rel='noopener noreferrer'>{text}</a>
{:else}
  <button type={type} disabled={disabled} class={`${buttonClasses} ${className}`}>{text}</button>
{/if}
