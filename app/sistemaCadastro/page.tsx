'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Bebas_Neue, Belanosima } from 'next/font/google';
import Image from 'next/image';
import '@/sistemaCadastro/global.css';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
});

const belanosima = Belanosima({
  weight: '400',
  subsets: ['latin'],
});

export default function CadastroPage() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('');
    setLoading(true);

    try {
      const response = await fetch('/api/cadastro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome_completo: nome, email, senha }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('Cadastro realizado com sucesso!');
        setNome('');
        setEmail('');
        setSenha('');
      } else {
        setStatus(data.error || 'Erro ao cadastrar usuário.');
      }
    } catch (error) {
      setStatus('Erro de conexão com o servidor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page">
      <div className="card">
        <Image
          src="/logoCinemax.png"
          alt="Logo Cinemax"
          width={80}
          height={80}
          className="logoCinemax"
        />

        <h1 className={bebasNeue.className}>CADASTRE-SE</h1>
        <h3 className={belanosima.className}>Crie sua conta para continuar assistindo</h3>

        <form onSubmit={handleSubmit} className="loginForm">
          <label className={belanosima.className}>
            Nome
            <input
              type="text"
              required
              placeholder="Seu nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />
          </label>

          <label className={belanosima.className}>
            Email
            <input
              type="email"
              required
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label className={belanosima.className}>
            Senha
            <input
              type="password"
              required
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />
          </label>

          <button type="submit" disabled={loading}>
            {loading ? 'Cadastrando...' : 'Cadastrar'}
          </button>

          <p className="loginText">
            Já tem uma conta? <Link href="/login">Entrar</Link>
          </p>
        </form>

        {status && <div className="statusMessage">{status}</div>}
      </div>
    </main>
  );
}
