import { BrainCircuit } from 'lucide-react'

function Brand() {
  return(
    <a href='#top' className='flex items-center gap-2 justify-center'>
      <div className='w-7 h-7 icon-container'>
        <BrainCircuit className='w-4 h-4' aria-hidden='true' />
      </div>
      <span className='text-sm font-bold whitespace-nowrap'>Agentic AI</span>
    </a>
  )
}

export default Brand
