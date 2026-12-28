import React from 'react'
import { Route, Routes } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import DayContainer from '../components/ui/DayContainer'
import Home from '../pages/Home'
import NotFound from '../pages/NotFound'
import Day01App from '../pages/Day-01/Day01App'
import Day02App from '../pages/Day-02/Day02App'
import Day03App from '../pages/Day-03/Day03App'
import Day04App from '../pages/Day-04/Day04App'
import Day05App from '../pages/Day-05/Day05App'
import Day06App from '../pages/Day-06/Day06App'
import Day07App from '../pages/Day-07/Day07App'
import Day08App from '../pages/Day-08/Day08App'
import Day09App from '../pages/Day-09/Day09App'
import Day10 from '../pages/Day-10/Day10'

// Reusable route list — just add your new project component + path below
const dayRoutes = [
  { path: 'day-01', Component: Day01App },
  { path: 'day-02', Component: Day02App },
  { path: 'day-03', Component: Day03App },
  { path: 'day-04/*', Component: Day04App },
  { path: 'day-05/*', Component: Day05App },
  { path: 'day-06/*', Component: Day06App },
  { path: 'day-07', Component: Day07App },
  { path: 'day-08/*', Component: Day08App },
  { path: 'day-09/*', Component: Day09App },
  { path: 'day-10/*', Component: Day10 },
]

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />

        {dayRoutes.map(({ path, Component }) => (
          <Route
            key={path}
            path={path}
            element={
              <DayContainer>
                <Component />
              </DayContainer>
            }
          />
        ))}

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes
