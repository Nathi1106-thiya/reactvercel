import React from 'react'
import HomeLinks from '../links/HomeLinks'
import PageHeading from '../components/ui/PageHeading'

const Home = () => {
  return (
    <section className="py-2 sm:py-6">
      <PageHeading title="REACT PROJECTS" />
      <HomeLinks />
    </section>
  )
}

export default Home
