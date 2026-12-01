import { useState, useEffect } from 'react'
import { getInsights } from '../services/insightsService.js'
import InsightCard from '../components/InsightCard.jsx'

function Insights() {

  const [insights, setInsights] = useState([])
  const [error, setError] = useState("")

  useEffect(() => {
    const loadInsights = async () => {
      try {
        const data = await getInsights()
        setInsights(data)
      } catch (error) {
        setError(error.message)
      }
    }
    loadInsights()
  }, [])

  return (
    <section id='insights-section' className='section-spacing relative flex flex-col justify-center items-center border-b border-surface bg-black overflow-hidden'>
      <div className='relative container-page w-full flex flex-col justify-center items-center gap-8 text-center'>
        <p className='eyebrow flex items-center justify-center gap-2'><span className='block text-[8px]'>✦</span>Insights<span className='block text-[8px]'>✦</span></p>
        <h2 className='max-w-4xl section-title'>Explore Agentic AI<span className='block text-accent'>Through real-world scenes</span></h2>
        {error && <p className='text-sm text-red-500' role="alert">{error}</p>} 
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
      </div>
    </section>
  )
}

export default Insights
