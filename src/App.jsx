import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Layout from './components/Layout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Mesas from './pages/Mesas.jsx'
import Cardapios from './pages/Cardapios.jsx'
import CardapioViewer from './pages/CardapioViewer.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/mesas" element={<Mesas />} />
        <Route path="/cardapios" element={<Cardapios />} />
      </Route>
      <Route path="/cardapio-viewer/:mesaId" element={<CardapioViewer />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default App
