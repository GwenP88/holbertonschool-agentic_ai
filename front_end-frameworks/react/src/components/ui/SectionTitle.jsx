function SectionTitle({ title, subtitle, as: Tag, className, animation }) {
  return (
    <Tag className={className} data-aos={animation}>
      {title}
      <span className='block text-accent'>{subtitle}</span>
    </Tag>
  )
}

export default SectionTitle
