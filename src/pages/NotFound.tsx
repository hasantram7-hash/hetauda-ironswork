import { useEffect } from 'react'

useEffect(() => {
  const existing = document.querySelector('.figma-bypass-link')
  if (existing) existing.remove()
  const existingStyle = document.querySelector('#figma-robotstxt')
  if (existingStyle) existingStyle.remove()
}, [])

export default function NotFoundPage() {
  return (
    <div className="bg-white min-h-screen">
      <PageHero
        label="404 · Page not found"
        title="This page isn't here."
        copy="The address may be out of date, or the page may have moved. Here are a few places to pick up where you left off."
      />
      <section className={`${container} ${section} flex flex-wrap gap-3`}>
        <Button to="#home">Back to Home</Button>
        <Button to="#services" variant="outline">Explore Our Services</Button>
        <Button to="#contact" variant="outline">Contact the Workshop</Button>
      </section>
    </div>
  )
}