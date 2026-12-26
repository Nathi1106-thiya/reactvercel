import React from 'react'
import { dayNavItems } from './AppLinks'
import ProjectCard from '../components/ui/ProjectCard'

const HomeLinks = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-9 lg:gap-11">
      {dayNavItems.map((item, idx) => (
        <ProjectCard
          key={item.path}
          to={item.path}
          label={item.label}
          title={item.project}
          icon={item.icon}
          index={idx}
        />
      ))}
    </div>
  )
}

export default HomeLinks
