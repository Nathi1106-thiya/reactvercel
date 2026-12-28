import React from 'react'
import { projects } from '../data/projects'
import PageHeading from './PageHeading'
import ProjectCard from './ProjectCard'

const Home = () => {
  return (
    <section className="py-2 sm:py-6">
      <PageHeading title="REACT PROJECTS" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-9 lg:gap-11">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            to={project.path}
            label={project.label}
            title={project.title}
            icon={project.icon}
            index={index}
          />
        ))}
      </div>
    </section>
  )
}

export default Home
