import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Cursor } from '@/components/Cursor'
import { LanguageProvider } from '@/i18n/LanguageContext'
import { ProjectsProvider } from '@/data/ProjectsContext'
import { Home } from '@/pages/Home'
import { ProjectDetail } from '@/pages/ProjectDetail'
import { AllProjects } from '@/pages/AllProjects'

function App() {
  return (
    <LanguageProvider>
      <ProjectsProvider>
        <BrowserRouter>
          {/* Global custom cursor — lives above all routes */}
          <Cursor />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projets" element={<AllProjects />} />
            <Route path="/projet/:id" element={<ProjectDetail />} />
          </Routes>
        </BrowserRouter>
      </ProjectsProvider>
    </LanguageProvider>
  )
}

export default App
