import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from '@/shared/components/ui'
import { HomePage, ResultsPage } from '@/features/search'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/results" element={<ResultsPage />} />
      </Routes>
      <Toaster />
    </BrowserRouter>
  )
}

export default App
