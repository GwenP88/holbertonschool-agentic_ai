import features from '../../data/features.js'
import FeatureCard from '../cards/FeatureCard.jsx'
import SectionBadge from '../ui/SectionBadge.jsx'
import SectionTitle from '../ui/SectionTitle.jsx'


function Features() {
  return (
    <section id='features-section' className='section-spacing relative flex flex-col justify-center items-center bg-black overflow-hidden scroll-mt-10'>
      <div className='relative container-page w-full flex flex-col justify-center items-center gap-8 text-center'>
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
        <div className='w-full mx-auto mt-12 grid-features'>
          {features.map((feature, index) => (
            <FeatureCard 
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
