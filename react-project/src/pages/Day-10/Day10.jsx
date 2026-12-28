import { Route, Routes } from 'react-router-dom'
import MainRouter from '../../components/Day-10/MainRouter'
import Home from './Home'
import LocalStorage from './LocalStorage'
import Login from './Login'
import Dashboard from './Dashboard'

const Day10 = () => {
  return (
    <Routes>
      <Route element={<MainRouter />}>
        <Route index element={<Home />} />
        <Route path="register" element={<LocalStorage />} />
        <Route path="login" element={<Login />} />
        <Route path="dashboard" element={<Dashboard />} />
      </Route>
    </Routes>
  )
}

export default Day10
