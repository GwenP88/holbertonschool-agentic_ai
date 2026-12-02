function SectionTitle({ title, subtitle, as: Tag, className }) {
  return (
    <Tag className={className}>
      {title}
      <span className='block text-accent'>{subtitle}</span>
    </Tag>
  )
}

export default SectionTitle
