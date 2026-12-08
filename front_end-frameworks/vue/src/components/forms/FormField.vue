<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: { type: String, required: true },
  label: { type: String, required: true },
  icon: { type: [Object, Function], required: true },
  type: { type: String, default: "text" },
  placeholder: { type: String, required: true },
  value: { type: String, required: true },
  isValid: { type: Boolean, required: true },
  helper: { type: String, required: true },
})

const helperId = computed(() => `${props.name}-helper`)
const fieldClasses = computed(() => `form-input text-sm shadow-surface transition ${props.isValid ? 'focus:border-primary' : 'focus:border-red-500'}`)

const emit = defineEmits(['update:value'])

</script>

<template>
  <div class="w-full flex flex-col gap-2">
    <label
      :for="name"
      class="ms-2 flex justify-start items-center gap-2 text-sm font-semibold"
    >
      <component
        :is="icon"
        class="w-4 h-4 text-primary"
      />
      {{ label }} 
    </label>
    <textarea
      v-if="type === 'textarea'"
      :id="name"
      :name="name"
      required
      autocomplete="off"
      :placeholder="placeholder"
      :value="value"
      :aria-describedby="helperId"
      class="min-h-32 resize-none"
      :class="fieldClasses"
      @input="emit('update:value', $event.target.value)"
    />
    <input
      v-else
      :id="name"
      :type="type"
      required
      :name="name"
      autocomplete="off"
      :placeholder="placeholder"
      :value="value"
      :aria-describedby="helperId"
      :class="fieldClasses"
      @input="emit('update:value', $event.target.value)"
    >
    <p
      :id="helperId"
      class="text-xs ms-2 min-h-4 text-muted"
    >
      {{ helper }}
    </p>
  </div>
</template>
