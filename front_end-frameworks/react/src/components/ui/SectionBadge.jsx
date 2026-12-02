function SectionBadge ({text}) {
  return (
    <p className='eyebrow flex items-center justify-center gap-2'>
      <span className='block text-[8px]'>✦</span>
      {text}
      <span className='block text-[8px]'>✦</span>
    </p>
  )
}

export default SectionBadge
