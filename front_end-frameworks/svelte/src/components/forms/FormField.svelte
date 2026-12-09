<script>
/** @type {{ name: string, label: string, icon: import('svelte').Component, type?: string, placeholder: string, value: string, isValid: boolean, helper: string  }} */
let { name, label, icon: Icon, type = 'text', placeholder, value = $bindable(), isValid, helper} = $props()

const helperId = $derived( `${name}-helper`)
const fieldClasses = $derived(`form-input text-sm shadow-surface transition ${isValid ? 'focus:border-primary' : 'focus:border-red-500'}`)
</script>

<div class='w-full flex flex-col gap-2'>

  <label for={name} class='ms-2 flex justify-start items-center gap-2 text-sm font-semibold'>
    <Icon class='w-4 h-4 text-primary'/>
    {label}
  </label>

  {#if type === 'textarea'}
    <textarea
      name={name}
      id={name}
      required
      autocomplete='off'
      placeholder={placeholder}
      bind:value={value}
      aria-describedby={helperId}
      class={`min-h-32 resize-none ${fieldClasses}`}
    ></textarea>
  {:else}
    <input
      type={type}
      id={name}
      name={name}
      required
      autocomplete='off'
      placeholder={placeholder}
      bind:value={value}
      aria-describedby={helperId}
      class={fieldClasses}
    />
  {/if}
  
  <p id={helperId} class='text-xs ms-2 min-h-4 text-muted'>{helper}</p>
</div>
