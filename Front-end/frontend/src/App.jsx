import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { AdminProducts } from './pages/AdminProducts';

function App() {
  // Simulando a lógica de login. 
  // Em um app real, isso viria de um Context ou localStorage.


  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  return (
    <Router>
      <Routes>
        {/* ROTA DE LOGIN: Envolvida em uma div estilizada sem Navbar */}
        <Route 
          path="/login" 
          element={
            <div className=''>
              <Login />
            </div>
          } 
        />

        {/* ESTRUTURA PRIVADA: Só aparece se estiver logado */}
        <Route
          path="*"
          element={
            isAuthenticated ? (
              <div className="  ">
                <Navbar />
                <main className="w-full">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/admin/products" element={<AdminProducts />} />
                    {/* Redireciona qualquer rota desconhecida para a home se estiver logado */}
                    <Route path="*" element={<Navigate to="/" />} />
                  </Routes>
                </main>
              </div>
            ) : (
              // Se tentar acessar qualquer coisa sem estar logado, manda pro login
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </Router>
  );
}

export default App;