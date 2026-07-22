import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'

const Expansao = lazy(() => import('./pages/Expansao'))
const JornadaParceiro = lazy(() => import('./pages/JornadaParceiro'))
const SessoesAcompanhamento = lazy(() => import('./pages/SessoesAcompanhamento'))
const Monitoramento = lazy(() => import('./pages/Monitoramento'))

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-paper">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 text-ink-soft text-sm">Carregando…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/expansao" element={<Expansao />} />
            <Route path="/jornada" element={<JornadaParceiro />} />
            <Route path="/sessoes" element={<SessoesAcompanhamento />} />
            <Route path="/monitoramento" element={<Monitoramento />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}

export default App
