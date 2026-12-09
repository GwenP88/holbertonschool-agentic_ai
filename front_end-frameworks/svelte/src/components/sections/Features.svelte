<script>
import features from '../../data/features.js'
import FeatureCard from '../cards/FeatureCard.svelte'
import SectionBadge from '../ui/SectionBadge.svelte'
import SectionTitle from '../ui/SectionTitle.svelte'
</script>

<section id='features-section' class='section-spacing relative flex flex-col justify-center items-center bg-black overflow-hidden scroll-mt-10'>
  <div class='relative container-page w-full flex flex-col justify-center items-center gap-8 text-center'>
    <SectionBadge 
      text='Features'
    />
    <SectionTitle 
      as='h2'
      title='Everything you need to build'
      subtitle='With powerful AI agents'
      className='max-w-4xl section-title'
      animation='fade-up'
    />  
    <div class='w-full mx-auto mt-12 grid-features'>
      {#each features as feature, index (feature.title)}
        <FeatureCard 
          icon={feature.icon}
          title={feature.title}
          description={feature.description}
          delay={index * 100}
        />
      {/each}
    </div>
  </div>
</section>
