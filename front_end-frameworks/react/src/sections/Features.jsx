import features from '../data/features.js'
import FeatureCard from '../components/FeatureCard.jsx'

function Features() {
  return (
    <section id='features-section' className='section-spacing relative flex flex-col justify-center items-center bg-black overflow-hidden'>
      <div className='relative container-page flex flex-col justify-center items-center gap-8 text-center'>
        <p className='eyebrow flex items-center justify-center gap-2'><span className='block text-[8px]'>✦</span>Features<span className='block text-[8px]'>✦</span></p>
        <h2 className='max-w-4xl section-title'>Everything you need to build<span className='block text-accent'>With powerful AI agents</span></h2>
        <div className='w-full mx-auto mt-12 grid md:grid-cols-3 gap-8'>
          {features.map((feature) => (
            <FeatureCard 
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
