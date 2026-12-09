<script>
import { onMount } from 'svelte'
import { LoaderCircle } from '@lucide/svelte'
import { getInsights } from '../../services/insightsService.js'
import InsightCard from '../cards/InsightCard.svelte'
import SectionBadge from '../ui/SectionBadge.svelte'
import SectionTitle from '../ui/SectionTitle.svelte'

let isLoading = $state(true)

/** @type {{ category: string, title: string, description: string, image: string }[]} */
let insights = $state([])

let error = $state('')

onMount(async () => {
  try {
    const data = await getInsights()
    insights = data
  } catch (newError) {
    if (newError instanceof Error) {
      error = newError.message
    } else {
      error = "An unexpected error occurred"
    }
  } finally {
    isLoading = false
  }
})
</script>

<section id='insights-section' class='section-spacing relative flex flex-col justify-center items-center border-b border-surface bg-black overflow-hidden scroll-mt-10'>
  <div class='relative container-page w-full flex flex-col justify-center items-center gap-8 text-center'>
    <SectionBadge 
      text='Insights'
    />
    <SectionTitle 
      as='h2'
      title='Explore Agentic AI'
      subtitle='Through real-world scenes'
      className='max-w-4xl section-title'
      animation='fade-up'
    />
    {#if error}
      <p class='text-sm text-red-500' role='alert'>{error}</p>
    {:else if isLoading}
      <div class='w-full mt-12 flex flex-col items-center justify-center gap-4'>
        <LoaderCircle class='w-8 h-8 text-primary animate-spin motion-reduce:animate-none'/>
        <p class='text-sm text-secondary'>Loading insights...</p>
      </div>
    {:else}
      <div class='w-full mt-12 grid-gallery'>
        {#each insights as insight, index (insight.title)}
          <InsightCard 
            index={index}
            category={insight.category}
            title={insight.title}
            description={insight.description}
            image={insight.image}
          />
        {/each}
      </div>
    {/if}
  </div>
</section>
