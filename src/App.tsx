import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Components from './pages/Components/Components'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/components" element={<Components />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App