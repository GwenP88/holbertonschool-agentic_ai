function FormField({ name, label, icon: Icon, type = 'text', placeholder, value, onChange, isValid, helper }) {

  const helperId = `${name}-helper`
  const fieldClasses = `form-input text-sm shadow-surface transition ${isValid ? 'focus:border-primary' : 'focus:border-red-500'}`

  return (
    <div className='w-full flex flex-col gap-2'>

      <label htmlFor={name} className='ms-2 flex justify-start items-center gap-2 text-sm font-semibold'>
        <Icon className='w-4 h-4 text-primary'/>
        {label}
      </label>

      {type === 'textarea' ? (
        <textarea
          name={name}
          id={name}
          required
          autoComplete='off'
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          aria-describedby={helperId}
          className={`min-h-32 resize-none ${fieldClasses}`}
        />
      ) : (
        <input
          type={type}
          id={name}
          name={name}
          required
          autoComplete='off'
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          aria-describedby={helperId}
          className={fieldClasses}
        />
      )}
      
      <p id={helperId} className='text-xs ms-2 min-h-4 text-muted'>{helper}</p>
    </div>
  )
}

export default FormField
