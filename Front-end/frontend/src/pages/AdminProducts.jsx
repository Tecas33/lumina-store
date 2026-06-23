import { useEffect, useState } from 'react';
import axios from 'axios';
import { Pencil, Trash2, Plus, X } from 'lucide-react';

export function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null); // NULL = Cadastro, ID = Edição
  
  // Estados do Formulário
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [categoryId, setCategoryId] = useState('');

  const loadData = async () => {
    try {
      const [resProd, resCat] = await Promise.all([
        axios.get('http://localhost:3001/products'),
        axios.get('http://localhost:3001/categories')
      ]);
      setProducts(resProd.data);
      setCategories(resCat.data);
    } catch (error) {
      console.error("Erro ao carregar dados", error);
    }
  };

  useEffect(() => { loadData(); }, []);

  // Abre o modal para Criar
  const handleOpenCreate = () => {
    setEditingId(null);
    setName(''); setPrice(''); setStock(''); setDescription(''); setImage(''); setCategoryId('');
    setIsModalOpen(true);
  };

  // Abre o modal para Editar
  const handleOpenEdit = (product) => {
    setEditingId(product.id);
    setName(product.name);
    setPrice(product.price);
    setStock(product.stock);
    setDescription(product.description || '');
    setImage(product.imageUrl || '');
    setCategoryId(product.categoryId || '');
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { name, description, price, stock, image, categoryId };

    try {
      if (editingId) {
        // Rota de EDITAR (PUT)
        await axios.put(`http://localhost:3001/products/${editingId}`, payload);
        alert("Produto atualizado!");
      } else {
        // Rota de CADASTRAR (POST)
        await axios.post('http://localhost:3001/products', payload);
        alert("Produto cadastrado!");
      }
      
      setIsModalOpen(false);
      loadData();
    } catch (error) {
      alert("Erro ao salvar. Verifique os dados.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Excluir este produto?")) {
      await axios.delete(`http://localhost:3001/products/${id}`);
      loadData();
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Gerenciar Produtos</h1>
        <button 
          onClick={handleOpenCreate}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl cursor-pointer flex items-center gap-2 transition"
        >
          <Plus size={20} /> Novo Produto
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 text-slate-400 text-xs uppercase">
              <th className="py-4 px-2">Produto</th>
              <th className="py-4 px-2">Preço</th>
              <th className="py-4 px-2 text-center">Ações</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-slate-50 hover:bg-slate-50">
                <td className="py-4 px-2 font-medium text-slate-700">{p.name}</td>
                <td className="py-4 px-2 text-slate-700 font-bold">R$ {p.price}</td>
                <td className="py-4 px-2 flex justify-center gap-2">
                  {/* BOTÃO EDITAR */}
                  <button onClick={() => handleOpenEdit(p)} className="text-amber-500 p-2 hover:bg-amber-50 rounded-lg cursor-pointer">
                    <Pencil size={18} />
                  </button>
                  {/* BOTÃO EXCLUIR */}
                  <button onClick={() => handleDelete(p.id)} className="text-red-500 p-2 hover:bg-red-50 rounded-lg cursor-pointer">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL ÚNICO PARA CADASTRO E EDIÇÃO */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl p-6 relative">
            <button onClick={() => setIsModalOpen(false)} className="absolute right-4 top-4 text-slate-400 hover:text-slate-600">
              <X size={24} />
            </button>
            
            <h2 className="text-xl font-bold mb-6 text-slate-800">
              {editingId ? 'Editar Produto' : 'Cadastrar Novo Produto'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Nome do Produto" required value={name} onChange={e => setName(e.target.value)}
                className="w-full p-3 bg-slate-50 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
              
              <div className="grid grid-cols-2 gap-4">
                <input type="number" step="0.01" placeholder="Preço" required value={price} onChange={e => setPrice(e.target.value)}
                  className="w-full p-3 bg-slate-50 border rounded-xl outline-none" />
                <input type="number" placeholder="Estoque" required value={stock} onChange={e => setStock(e.target.value)}
                  className="w-full p-3 bg-slate-50 border rounded-xl outline-none" />
              </div>

              <select required value={categoryId} onChange={e => setCategoryId(e.target.value)}
                className="w-full p-3 bg-slate-50 border rounded-xl outline-none">
                <option value="">Selecione uma Categoria</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>

              <input type="text" placeholder="URL da Imagem" value={image} onChange={e => setImage(e.target.value)}
                className="w-full p-3 bg-slate-50 border rounded-xl outline-none" />

              <textarea placeholder="Descrição" value={description} onChange={e => setDescription(e.target.value)}
                className="w-full p-3 bg-slate-50 border rounded-xl outline-none h-24" />

              <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition">
                {editingId ? 'Salvar Alterações' : 'Salvar Produto'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}