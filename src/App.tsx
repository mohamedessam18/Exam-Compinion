import { Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './hooks/useTheme'
import Layout from './components/Layout'
import Home from './pages/Home'
import ExamViewer from './pages/ExamViewer'
import Solutions from './pages/Solutions'
import ExamMap from './pages/ExamMap'
import Review from './pages/Review'
import Practice from './pages/Practice'
import Dashboard from './pages/Dashboard'

export default function App() {
  return (
    <ThemeProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/exam" element={<ExamViewer />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/map" element={<ExamMap />} />
          <Route path="/review" element={<Review />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Layout>
    </ThemeProvider>
  )
}
