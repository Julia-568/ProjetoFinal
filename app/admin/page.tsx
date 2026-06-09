'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import './admin.css';
import Header from '@/components/header/header';


export default function AdminPage() {
  const [contatos, setContatos] = useState([]);
  const [formData, setFormData] = useState({ nome_completo: '', email: '', senha: ''});
  const [editingId, setEditingId] = useState<number | null>(null);
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetchContatos();
  }, []);

  const fetchContatos = async () => {
    try {
      const response = await fetch('/api/cadastro');
      const data = await response.json();
      if (response.ok) {
        setContatos(data);
      } else {
        setStatus(`Erro ao carregar dados: ${data.error}`);
      }
    } catch (error) {
      setStatus('Erro de conexão ao buscar registros.');
    }
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setStatus('Processando...');

    const url = '/api/cadastro';
    const method = editingId ? 'PUT' : 'POST';

    const dadosParaEnviar = editingId ? { id: editingId, ...formData } : formData;

    try {
      const response = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dadosParaEnviar),
      });

      if (response.ok) {
        setStatus(editingId ? 'Registro atualizado com sucesso!' : 'Novo registro adicionado!');
        setFormData({ nome_completo: '', email: '', senha: ''});
        setEditingId(null);
        fetchContatos();
      } else {
        const data = await response.json();
        setStatus(`Erro: ${data.error}`);
      }
    } catch (error) {
      setStatus('Erro de conexão ao salvar.');
    }
  };

  const handleEditClick = (contato: any) => {
    setEditingId(contato.id);
    setFormData({
      nome_completo: contato.nome_completo,
      email: contato.email,
      senha: contato.senha,
    });
    setStatus(`Editando o registro #${contato.id}`);
  };

  const handleDelete = async (id: any) => {
    if (!confirm('Tem certeza que deseja excluir este contato?')) return;

    try {
      const response = await fetch('/api/cadastro', { 
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: id })
      });

      if (response.ok) {
        setStatus('Contato excluído com sucesso!');
        fetchContatos();
        if (editingId === id) handleCancelEdit();
      } else {
        const data = await response.json();
        setStatus(`Erro ao excluir: ${data.error}`);
      }
    } catch (error) {
      setStatus('Erro de conexão ao excluir.');
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ nome_completo: '', email: '', senha: ''});
    setStatus('');
  };

  return (
    <main className="min-h-screen bg-gray-100 p-8 pt-28 text-gray-800">
      <Header />
      <div className="max-w-6xl mx-auto">
        
        {/* FORMULÁRIO DE EDIÇÃO */}
        {editingId && (
          <div className="bg-white p-6 rounded-lg shadow-md mb-8 max-w-xl">
            <h2 className="text-xl font-bold mb-4 text-amber-600">Editar Registro #{editingId}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Nome Completo:</label>
                <input type="text" required className="w-full p-2 border rounded" value={formData.nome_completo}
                  onChange={(e) => setFormData({ ...formData, nome_completo: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email:</label>
                <input type="email" className="w-full p-2 border rounded" value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Senha:</label>
                <input type="text" required className="w-full p-2 border rounded" value={formData.senha}
                  onChange={(e) => setFormData({ ...formData, senha: e.target.value })} />
              </div>
              <div className="flex gap-2">
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
                  Salvar Alterações
                </button>
                <button type="button" onClick={handleCancelEdit} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}

        {/* FEEDBACK STATUS */}
        {status && (
          <div className="mb-4 p-3 bg-blue-50 text-blue-800 rounded-md font-medium text-sm border border-blue-200">
            {status}
          </div>
        )}
        
        <h2 className="text-xl font-bold mb-4 text-gray-900">CLIENTES CINEMAX</h2>
        <br />
        {/* LISTAGEM */}
        <div className="divGeral">
          {contatos.length === 0 ? (
            <p className="text-gray-500">Nenhum registro encontrado no banco de dados.</p>
          ) : (
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="p-3 font-semibold">ID</th>
                  <th className="p-3 font-semibold">Nome</th>
                  <th className="p-3 font-semibold">Email</th>
                  <th className="p-3 font-semibold">Senha</th>
                  <th className="p-3 font-semibold">Ações</th>
                </tr>
              </thead>
              <tbody>
                {contatos.map((contato: any) => (
                  <tr key={contato.id} className="infosUsuario">
                    <td className="p-3 font-mono">{contato.id}</td>
                    <td className="p-3 font-medium text-gray-900">{contato.nome_completo}</td>
                    <td className="p-3 text-gray-600">{contato.email}</td>
                   
                    <td className="p-3 text-gray-600">{contato.senha || '-'}</td>
                    <td className="p-3 flex gap-2">
                      <button onClick={() => handleEditClick(contato)} className="text-xs bg-amber-400 text-white px-2 py-1 rounded hover:bg-amber-500 font-medium transition">
                        Editar
                      </button>
                      <button onClick={() => handleDelete(contato.id)} className="text-xs bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 font-medium transition">
                        Excluir
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </div>
    </main>
  );
}