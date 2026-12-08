async function getInsights() {
  const response = await fetch('./data/insights.json')
  if (!response.ok)
    throw new Error ('Unable to load insights')
  return await response.json()
}

export {getInsights}
