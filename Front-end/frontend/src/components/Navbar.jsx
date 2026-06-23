import { Link, useNavigate } from 'react-router-dom';

export function Navbar() {

  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('isAuthenticated');
    // Força o redirecionamento para o login e limpa o estado global
    window.location.href = '/login'; 
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="container mx-auto px-6 h-20 flex justify-between items-center">

        {/* LOGO */}
        <Link to="/" className="text-2xl font-black tracking-tighter text-slate-900 group">
          LUMINA<span className="text-blue-600 group-hover:text-slate-900 transition-colors">STORE</span>
        </Link>

        {/* LINKS DE NAVEGAÇÃO */}
        <div className="flex items-center gap-10">

          {/* Menu Principal */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors uppercase tracking-widest">
              Início
            </Link>

            {/* Link para a seção Sobre na Home */}
            <a href="#sobre" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors uppercase tracking-widest">
              Sobre
            </a>

            <Link to="/products" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors uppercase tracking-widest">
              Produtos
            </Link>
          </div>

          {/* Divisor Visual */}
          <div className="hidden md:block h-6 w-[1px] bg-slate-200"></div>

          {/* Menu Dashboard e Ações */}
          <div className="flex items-center gap-6">
            <Link
              to="/admin/dashboard"
              className="flex items-center gap-2 text-sm font-black text-blue-600 hover:text-slate-900 transition-all uppercase tracking-tighter"
            >
              <i className="fa-solid fa-chart-line text-lg"></i>
              <span className="hidden sm:inline">Dashboard</span>
            </Link>

            {/* Ícone de Perfil/Sair (Já que ele está logado) */}
            <div className="flex items-center gap-4 border-l border-slate-100 pl-6">
              <button title="Meu Perfil" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-blue-100 hover:text-blue-600 transition-all cursor-pointer">
                <i className="fa-solid fa-circle-user text-xl"></i>
              </button>

               
              <button onClick={handleLogout} title="Sair" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-red-100 hover:text-red-600 transition-all cursor-pointer">
                <i className="fa-solid fa-right-from-bracket"></i>
              </button>
            </div>
          </div>

        </div>
      </div>
    </nav>
  );
}