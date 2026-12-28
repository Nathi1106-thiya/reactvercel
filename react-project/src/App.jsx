import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { projects } from './data/projects'
import Layout from './components/Layout'
import DayContainer from './components/DayContainer'
import Home from './components/Home'
import NotFound from './components/NotFound'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />

        {projects.map(({ id, path, Component, hasSubRoutes }) => {
          const routePath = hasSubRoutes ? `${path.replace(/^\//, '')}/*` : path.replace(/^\//, '')
          return (
            <Route
              key={id}
              path={routePath}
              element={
                <DayContainer>
                  <Component />
                </DayContainer>
              }
            />
          )
        })}

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
