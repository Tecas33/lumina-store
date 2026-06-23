import { useState } from 'react';
import { LogIn, UserPlus, Mail, Lock, User } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

 

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    if (isLogin) {
      // CHAMA A NOVA ROTA DE LOGIN DO BACKEND
      const response = await axios.post('http://localhost:3001/login', {
        email,
        password
      });

      // Se o login for bem-sucedido:
      localStorage.setItem('user', JSON.stringify(response.data));
      localStorage.setItem('isAuthenticated', 'true');
      
      // Redireciona para a home
      window.location.href = '/'; 
      
    } else {
      // Lógica de cadastro que você já tinha
      const response = await axios.post('http://localhost:3001/users', {
        name, email, password
      });
      alert(`Usuário ${response.data.name} criado! Faça login.`);
      setIsLogin(true);
    }
  } catch (error) {
    // Exibe o erro vindo do backend (Ex: "Senha incorreta")
    alert(error.response?.data?.error || "Erro ao processar requisição");
  }
};

  return (
    <div className="flex min-h-[80vh] items-center justify-center">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-slate-100">

        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-800">
            {isLogin ? 'Bem-vindo ao Lumina!' : 'Criar conta'}
          </h2>
          <p className="text-slate-500 mt-2">
            {isLogin ? 'Acesse sua conta para gerenciar a loja' : 'Registre-se para começar a comprar'}
          </p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="relative">
              <User className="absolute left-3 top-3 text-slate-400" size={20} />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nome completo"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>
          )}

          <div className="relative">
            <Mail className="absolute left-3 top-3 text-slate-400" size={20} />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Seu melhor e-mail"
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3 text-slate-400" size={20} />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Sua senha"
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
          >
            {/* Envolvemos os ícones em um span com key para o React não se perder */}
            {/* <span key={isLogin ? 'login-icon' : 'signup-icon'}>
              {isLogin ? <LogIn size={20} /> : <UserPlus size={20} />}
            </span> */}

            {isLogin ? 'Entrar' : 'Cadastrar'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            type="button" // Importante adicionar type="button" para não enviar o formulário sem querer
            onClick={() => setIsLogin(!isLogin)} // <--- ESSA LINHA FAZ A MÁGICA
            className="text-blue-600 font-medium hover:underline"
          >
            {isLogin ? 'Não tem uma conta? Cadastre-se' : 'Já tem conta? Faça login'}
          </button>
        </div>
      </div>
    </div>
  );
}