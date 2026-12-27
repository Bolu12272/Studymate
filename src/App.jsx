import { Routes, Route, Navigate } from 'react-router-dom'
import { SubjectProvider } from './context/SubjectContext'

import Subjects from './pages/Subjects'
import SubjectDetail from './pages/SubjectDetail'

function App() {
  return (
    <SubjectProvider>  
      <Routes>
          <Route path="/" element={<Navigate to="/subjects" />}/>

          <Route path="/subjects" element={<Subjects />} />

          <Route path="/subjects/:id" element={<SubjectDetail/>}/>
      </Routes>
    </SubjectProvider>
  )
}

export default App