import { useEffect } from 'react'

useEffect(() => {
  const existing = document.querySelector('.figma-bypass-link')
  if (existing) existing.remove()
  const existingStyle = document.querySelector('#figma-robotstxt')
  if (existingStyle) existingStyle.remove()
}, [])

export default function ThankYouPage() {
  return (
    <div className="bg-white min-h-screen">
      <ResultPage thanks/>
    </div>
  )
}