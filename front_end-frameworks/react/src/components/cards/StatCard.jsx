function StatCard({ value, label }) {
  return(
    <div className='card-stat'>
      <strong className='block text-3xl min-[375px]:text-4xl font-black text-accent'>{value}</strong>
      <span className='block mt-1 text-xs text-muted'>{label}</span>
    </div>
  )
}

export default StatCard
