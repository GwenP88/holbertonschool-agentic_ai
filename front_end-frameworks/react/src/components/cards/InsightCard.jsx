function InsightCard({ category, title, description, image, index }) {
  return (
    <article className={`group relative min-h-80 rounded-3xl border border-border bg-background shadow-surface overflow-hidden ${index === 0 ? `sm:col-span-2` : ''}`}>
      <img src={image} alt={title} loading="lazy" className='absolute inset-0 w-full h-full object-cover opacity-50 transition duration-500 group-hover:scale-110 group-hover:opacity-75' />
      <div className='absolute inset-0 bg-linear-to-t from-black via-black/70 to-transparent'></div>
      <div className='relative min-h-80 p-6 flex flex-col justify-end items-start text-start z-10'>
        <span className='eyebrow flex items-center justify-center gap-2'>{category}</span>
        <h3 className='mt-2 text-2xl font-bold'>{title}</h3>
        <p className='max-w-sm mt-1 text-sm text-muted'>{description}</p>
      </div>
    </article>
  )
}

export default InsightCard
