import { useState, useEffect } from 'react'
import { LoaderCircle } from 'lucide-react'
import { getInsights } from '../../services/insightsService.js'
import InsightCard from '../cards/InsightCard.jsx'
import SectionBadge from '../ui/SectionBadge.jsx'
import SectionTitle from '../ui/SectionTitle.jsx'


function Insights() {

  const [insights, setInsights] = useState([])
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadInsights = async () => {
      try {
        const data = await getInsights()
        setInsights(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setIsLoading(false)
      }
    }
    loadInsights()
  }, [])

  return (
    <section id='insights-section' className='section-spacing relative flex flex-col justify-center items-center border-b border-surface bg-black overflow-hidden scroll-mt-10'>
      <div className='relative container-page w-full flex flex-col justify-center items-center gap-8 text-center'>
        <SectionBadge 
          text='Insights'
        />
        <SectionTitle 
          as='h2'
          title='Explore Agentic AI'
          subtitle='Through real-world scenes'
          className='max-w-4xl section-title'
          animation='fade-up'
        />  
        {error && <p className='text-sm text-red-500' role='alert'>{error}</p>}
        {isLoading ? (
          <div className='w-full mt-12 flex flex-col items-center justify-center gap-4'>
            <LoaderCircle className='w-8 h-8 text-primary animate-spin motion-reduce:animate-none'/>
            <p className='text-sm text-secondary'>Loading insights...</p>
          </div>
        ) : (
          <div className='w-full mt-12 grid-gallery'>
            {insights.map((insight, index) => (
              <InsightCard 
                key={insight.title}
                index={index}
                category={insight.category}
                title={insight.title}
                description={insight.description}
                image={insight.image}
              />
            ))}
          </div>
        )}
        
      </div>
    </section>
  )
}

export default Insights
