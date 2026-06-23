import { useEffect, useState } from 'react';
import axios from 'axios';

export function Home() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [scrolled, setScrolled] = useState(false);

  // Efeito para mudar o estilo ao rolar a página
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);

    axios.get('http://localhost:3001/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-[#f8fafc] min-h-screen font-sans selection:bg-blue-100 selection:text-blue-600">

      {/* 1. HERO SECTION COM OVERLAY DINÂMICO */}
      <section className="relative h-[90vh] m-10 flex items-center justify-center rounded-[2rem] overflow-hidden">
        {/* Background com Parallax-like effect */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=2070"
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
            alt="Lumina Store Hero"
          />
          {/* <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/40 to-[#f8fafc] tracking-tighter"></div> */}
        </div>

        <div className="relative z-10 max-w-5xl px-6 text-center text-white">
          <span className="inline-block py-1 px-4 rounded-full bg-blue-500/20 border border-blue-400/30 backdrop-blur-md text-blue-300 text-sm font-bold mb-6 animate-fade-in">
            NOVA COLEÇÃO 2026
          </span>
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] drop-shadow-2xl">
            O Futuro do Estilo <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">Começa Aqui.</span>
          </h1>

          {/* Barra de Busca Premium */}
          <div className="relative max-w-2xl mx-auto group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative">
              <input
                type="text"
                placeholder="Pesquisar produtos exclusivos..."
                className="w-full bg-white/95 backdrop-blur-xl text-slate-900 py-5 pl-14 pr-8 rounded-full text-lg shadow-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-slate-400"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <i className="fa-solid fa-magnifying-glass absolute left-6 top-1/2 -translate-y-1/2 text-blue-600 text-xl"></i>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST BADGES (CARDS DE CONFIANÇA) */}
      <section className="container mx-auto px-6 -mt-20 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: 'fa-shield-halved', title: 'Segurança Garantida', desc: 'Sua privacidade é nossa prioridade.', color: 'blue' },
            { icon: 'fa-truck-fast', title: 'Express Delivery', desc: 'Receba em até 24h em Luanda.', color: 'indigo' },
            { icon: 'fa-gem', title: 'Curadoria Premium', desc: 'Apenas produtos originais e testados.', color: 'purple' }
          ].map((item, idx) => (
            <div key={idx} className="bg-white/80 backdrop-blur-md p-8 rounded-[2rem] cursor-pointer shadow-xl shadow-slate-200/50 border border-white hover:border-blue-200 transition-all hover:scale-[1.02] group">
              <div className={`w-14 h-14 bg-${item.color}-50 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform`}>
                <i className={`fa-solid ${item.icon} text-2xl text-${item.color}-600`}></i>
              </div>
              <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
              <p className="text-slate-500 mt-2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SECTION SOBRE (O CRIADOR & A MISSÃO) */}
      <section className="container mx-auto px-6 py-32 relative overflow-hidden">
        {/* Elementos decorativos de fundo para ar de tecnologia */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-60 -z-10"></div>

        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

          {/* Lado Esquerdo: Imagem com Badge de Especialista */}
          <div className="flex-1 relative group">
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600 to-indigo-400 rounded-[3.5rem] blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>

            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border border-white/50">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=2072"
                className="w-full h-full object-cover transform group-hover:scale-105 transition duration-700"
                alt="Tecnologia e Desenvolvimento"
              />
              {/* Badge Flutuante sobre a Imagem */}
              <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-2xl p-6 rounded-2xl border border-white/20 shadow-2xl">
                <p className="text-white text-sm font-medium leading-relaxed">
                  "Arquitetura orientada a performance e interfaces de alta fidelidade são o DNA de cada projeto que construo."
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-10 h-1 bg-blue-500 rounded-full"></div>
                  <span className="text-blue-300 text-xs font-bold uppercase tracking-wider">Tech Stack: React + API restful + Express</span>
                </div>
              </div>
            </div>
          </div>

          {/* Lado Direito: Conteúdo e Storytelling */}
          <div className="flex-1 space-y-10">
            <div className="space-y-4">
              <h4 className="text-blue-600 font-black text-sm uppercase tracking-[0.3em]">The Founder & Vision</h4>
              <h2 className="text-5xl font-black text-slate-900 leading-tight">
                Engenharia de Software <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">Transformada em Estilo.</span>
              </h2>
            </div>

            <div className="space-y-6">
              <p className="text-slate-600 text-xl leading-relaxed">
                Olá, sou o idealizador da <strong>Lumina Store</strong>. Com 3 anos de experiência como <span className="text-slate-900 font-semibold">Desenvolvedor Full-Stack</span>, construí este ecossistema focando no que há de mais moderno: escalabilidade com React.js e integração robusta com APIs RESTful.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-blue-600">
                    <i className="fa-solid fa-code text-sm"></i>
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 text-sm">Expertise Técnica</h5>
                    <p className="text-xs text-slate-500 mt-1">Interfaces escaláveis e APIs sólidas em Node.js/Laravel.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-blue-600">
                    <i className="fa-solid fa-bullseye text-sm"></i>
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 text-sm">O Objetivo Lumina</h5>
                    <p className="text-xs text-slate-500 mt-1">Democratizar produtos premium através de uma UX impecável.</p>
                  </div>
                </div>
              </div>

              <p className="text-slate-600 text-lg leading-relaxed">
                O objetivo da Lumina Store vai além das vendas: é um manifesto de como a tecnologia pode simplificar o acesso a produtos de alto impacto, unindo design moderno com performance de ponta.
              </p>
            </div>

            {/* Links de Especialidades (Pills) */}
            <div className="flex flex-wrap gap-2 pt-2">
              {['React + TypeScript', 'Tailwind CSS', 'API Integration', 'Full-Stack Architecture'].map((tech) => (
                <span key={tech} className="px-4 py-2 bg-slate-50 border border-slate-100 text-slate-500 text-xs font-bold rounded-lg uppercase tracking-tight">
                  {tech}
                </span>
              ))}
            </div>

            <div className="pt-6">
              <a
                href="https://tecas-jose.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-4 bg-blue-600 text-white px-10 py-5 rounded-2xl font-bold hover:bg-slate-900 transition-all shadow-2xl shadow-blue-200 hover:shadow-none cursor-pointer"
              >
                Ver Portfólio do Desenvolvedor
                <i className="fa-solid fa-arrow-right group-hover:translate-x-2 transition-transform"></i>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 4. GRADE DE PRODUTOS (ESTILO SHOWCASE) */}
      {/* 4. LISTAGEM DE PRODUTOS (CLEAN & MODERN) */}
      <section className="mb-32 ">
        <div className="container mx-auto px-6">

          {/* Cabeçalho Alinhado à Esquerda */}
          <div className="mb-16">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">
              Nossos Produtos
            </h2>
            <div className="w-20 h-1.5 bg-blue-600 mt-4 rounded-full"></div>
            <p className="text-slate-500 mt-6 text-lg max-w-xl">
              Qualidade selecionada e performance garantida em cada item da nossa vitrine exclusiva.
            </p>
          </div>

          {/* Grid de Cards Separados */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-[2.5rem] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(37,99,235,0.12)] transition-all duration-500 flex flex-col h-full overflow-hidden"
              >
                {/* Container da Imagem */}
                <div className="p-3">
                  <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-slate-100">
                    <img
                      // Se não houver imagem, ele gera uma baseada no nome do produto ou uma genérica de tech
                      src={product.imageUrl || `https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800`}
                      className="w-full h-full object-cover transform transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                      alt={product.name}
                      onError={(e) => {
                        e.target.src = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800";
                      }}
                    />

                    {/* Badge Flutuante Glassmorphism */}
                    <div className="absolute top-4 left-4">
                      <span className="py-2 px-4 rounded-xl bg-white/70 backdrop-blur-md border border-white/20 shadow-sm text-blue-700 text-[10px] font-black uppercase tracking-[0.15em]">
                        {product.category?.name || "Premium"}
                      </span>
                    </div>

                    {/* Overlay de brilho no hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                </div>

                {/* Conteúdo do Card */}
                <div className="px-7 pb-8 flex flex-col flex-grow">
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors duration-300 line-clamp-2 leading-tight">
                      {product.name}
                    </h3>
                    {/* <p className="text-slate-400 text-xs mt-2 font-medium">Ref: 00{product.id}LS</p> */}
                  </div>

                  <div className="mt-8">
                    <div className="flex items-end justify-between mb-6">
                      <div className="flex flex-col">
                        <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Preço Lumina</span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-blue-600 font-bold text-sm">R$</span>
                          <span className="text-3xl font-black text-slate-900 tracking-tighter">
                            {Number(product.price).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </span>
                        </div>
                      </div>

                      {/* Tag de desconto fictícia para dar "cor" ao layout */}
                      <div className="bg-green-100 text-green-600 text-[10px] font-bold px-2 py-1 rounded-md">
                        -10%
                      </div>
                    </div>

                    {/* Botão Ultra Profissional */}
                    <button className="w-full relative overflow-hidden bg-blue-600 text-white py-4.5 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all duration-300 hover:bg-slate-900 active:scale-95 cursor-pointer shadow-lg shadow-blue-200 hover:shadow-none group/btn">
                      <i className="fa-solid fa-cart-plus text-lg transition-transform duration-500 group-hover/btn:rotate-12"></i>
                      <span className="tracking-wide">Adicionar ao carrinho</span>

                      {/* Efeito de brilho que passa pelo botão no hover */}
                      <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FOOTER ARCHITECTURE */}
      <footer className="bg-[#0f172a] rounded-t-[3rem] pt-32 pb-12 mt-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">

            {/* Coluna 1: Logo e Social */}
            <div className="space-y-8">
              <h2 className="text-3xl font-black tracking-tighter text-white">
                LUMINA<span className="text-blue-500">STORE</span>
              </h2>
              <div className="flex gap-5">
                {['instagram', 'facebook', 'twitter', 'linkedin'].map(social => (
                  <a key={social} href="#" className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-lg">
                    <i className={`fa-brands fa-${social} text-lg`}></i>
                  </a>
                ))}
              </div>
            </div>

            {/* Outras Colunas */}
            {[
              { title: 'Shop', links: ['Eletrônicos', 'Moda', 'Acessórios', 'Lançamentos'] },
              { title: 'Suporte', links: ['Rastreio', 'Devoluções', 'Privacidade', 'FAQ'] },
              {
                title: 'Contato', icons: [
                  { i: 'fa-phone', t: '+244 9XX XXX XXX' },
                  { i: 'fa-envelope', t: 'vip@lumina.store' },
                  { i: 'fa-location-dot', t: 'Luanda, Angola' }
                ]
              }
            ].map((col, idx) => (
              <div key={idx} className="space-y-8">
                <h4 className="text-sm font-black uppercase tracking-[0.2em] text-blue-500/80">{col.title}</h4>
                <ul className="space-y-4">
                  {col.links?.map(link => (
                    <li key={link}>
                      <a href="#" className="text-slate-400 font-medium hover:text-white transition-colors duration-300">
                        {link}
                      </a>
                    </li>
                  ))}
                  {col.icons?.map((item, i) => (
                    <li key={i} className="flex items-center gap-4 text-slate-400">
                      <i className={`fa-solid ${item.i} text-blue-500/60 w-5`}></i>
                      <span className="font-medium text-sm">{item.t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Copyright e Pagamentos */}
          <div className="pt-12 border-t border-slate-800 flex flex-col text-center items-center md:flex-row justify-between items-center gap-6">
            <p className="text-slate-500 font-medium text-sm text-center">
              &copy; 2026 Lumina Store. Projetado por <span className="text-white">José</span>.
            </p>
            <div className="flex gap-8 text-slate-600 text-2xl opacity-50">
              <i className="fa-brands fa-cc-visa"></i>
              <i className="fa-brands fa-cc-mastercard"></i>
              <i className="fa-brands fa-cc-apple-pay"></i>
            </div>
          </div>
        </div>
      </footer>

      {/* CSS ADICIONAL PARA ANIMAÇÕES (Coloque no seu Index.css) */}
      <style>{`
        
        @keyframes slow-zoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        .animate-slow-zoom {
          animation: slow-zoom 20s infinite alternate ease-in-out;
        }
        .animate-fade-in {
          animation: fadeIn 1s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}