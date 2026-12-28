import { Routes, Route, Navigate } from 'react-router-dom'

import Subjects from './pages/Subjects'
import SubjectDetail from './pages/SubjectDetail'
import Favourites from './pages/Favourites'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/subjects" />} />

      <Route path="/subjects" element={<Subjects />} />

      <Route path="/subjects/:id" element={<SubjectDetail />} />

      <Route path="/favourites" element={<Favourites />} />
    </Routes>
  )
}

export default App
