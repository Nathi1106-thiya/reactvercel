import {
  LayoutTemplate,
  Boxes,
  CreditCard,
  Compass,
  Navigation,
  Layers,
  SlidersHorizontal,
  Database,
  UserCog,
  HardDrive,
  Timer,
  Search,
  Users,
} from 'lucide-react'

import Day01App from '../projects/Day-01/Day01App'
import Day02App from '../projects/Day-02/Day02App'
import Day03App from '../projects/Day-03/Day03App'
import Day04App from '../projects/Day-04/Day04App'
import Day05App from '../projects/Day-05/Day05App'
import Day06App from '../projects/Day-06/Day06App'
import Day07App from '../projects/Day-07/Day07App'
import Day08App from '../projects/Day-08/Day08App'
import Day09App from '../projects/Day-09/Day09App'
import Day10 from '../projects/Day-10/Day10'
import Day11App from '../projects/Day-11/Day11App'
import Day12App from '../projects/Day-12/Day12App'
import Day14App from '../projects/Day-14/Day14App'
import Day15App from '../projects/Day-15/Day15App'

/*
  ============================================================
  புதிய Project / Task சேர்க்க 2 ஈஸி ஸ்டெப்ஸ்:
  Step 1: src/projects/Day-11/Day11App.jsx என்று உங்க ஃபைல் போடுங்க.
  Step 2: மேல import பண்ணி, கீழ இருக்குற list-ல ஒரு line add பண்ணுங்க!

  (Card, Route, Navbar breadcrumb எல்லாம் தானா வந்துரும்!)
  - icon: optional (விடலாம், default icon வரும்)
  - hasSubRoutes: true (அந்த project-குள்ள nested <Routes> இருந்தா மட்டும்)
  ============================================================
*/
export const projects = [
  {
    id: '01',
    path: '/day-01',
    label: 'Day 01',
    title: 'Student Portal',
    icon: LayoutTemplate,
    Component: Day01App,
  },
  {
    id: '02',
    path: '/day-02',
    label: 'Day 02',
    title: 'Props & Children',
    icon: Boxes,
    Component: Day02App,
  },
  {
    id: '03',
    path: '/day-03',
    label: 'Day 03',
    title: 'Reusable Cards',
    icon: CreditCard,
    Component: Day03App,
  },
  {
    id: '04',
    path: '/day-04',
    label: 'Day 04',
    title: 'Router Portal',
    icon: Compass,
    Component: Day04App,
    hasSubRoutes: true,
  },
  {
    id: '05',
    path: '/day-05',
    label: 'Day 05',
    title: 'useNavigate Flow',
    icon: Navigation,
    Component: Day05App,
    hasSubRoutes: true,
  },
  {
    id: '06',
    path: '/day-06',
    label: 'Day 06',
    title: 'Outlet Layout',
    icon: Layers,
    Component: Day06App,
    hasSubRoutes: true,
  },
  {
    id: '07',
    path: '/day-07',
    label: 'Day 07',
    title: 'State & Toggle',
    icon: SlidersHorizontal,
    Component: Day07App,
  },
  {
    id: '08',
    path: '/day-08',
    label: 'Day 08',
    title: 'Data Rendering',
    icon: Database,
    Component: Day08App,
    hasSubRoutes: true,
  },
  {
    id: '09',
    path: '/day-09',
    label: 'Day 09',
    title: 'CRUD Manager',
    icon: UserCog,
    Component: Day09App,
    hasSubRoutes: true,
  },
  {
    id: '10',
    path: '/day-10',
    label: 'Day 10',
    title: 'Local Storage',
    icon: HardDrive,
    Component: Day10,
    hasSubRoutes: true,
  },
  {
    id: '11',
    path: '/day-11',
    label: 'Day 11',
    title: 'Timers & useEffect',
    icon: Timer,
    Component: Day11App,
    hasSubRoutes: true,
  },
  {
    id: '12',
    path: '/day-12',
    label: 'Day 12',
    title: 'Timer, Fetch & Reset',
    icon: Timer,
    Component: Day12App,
    hasSubRoutes: true,
  },
  {
    id: '14',
    path: '/day-14',
    label: 'Day 14',
    title: 'Search & Practice',
    icon: Search,
    Component: Day14App,
    hasSubRoutes: true,
  },
  {
    id: '15',
    path: '/day-15',
    label: 'Day 15',
    title: 'Name List & Fetch',
    icon: Users,
    Component: Day15App,
    hasSubRoutes: true,
  },
]
