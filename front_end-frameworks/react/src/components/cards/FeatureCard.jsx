function FeatureCard({ icon:Icon, title, description, delay }) {
  return (
    <article className='card-feature flex flex-col justify-start items-start gap-4 text-start' data-aos='fade-up' data-aos-delay={delay}>
      <div className='w-8 h-8 icon-container'>
        <Icon className='w-5 h-5'/>
      </div>
      <h3 className='text-sm font-bold'>{title}</h3>
      <p className='-mt-3 text-sm text-muted'>{description}</p>
    </article>
  )
}

export default FeatureCard
