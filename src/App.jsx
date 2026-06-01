import React from 'react'
import Hero from './components/Hero'
import ReviewLayout from './components/ReviewPanel'
import ChecksSection from './components/ChecksSection'

export const App = () => {
  return (
    <div>
      <Hero />
      <ReviewLayout />
      <ChecksSection />
    </div>
  )
}
