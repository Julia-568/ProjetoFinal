'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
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

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('Sucesso! Redirecionando...');
        localStorage.setItem('user_session', JSON.stringify(data.user));
        router.push('/');
      } else {
        setStatus(`Erro: ${data.error || 'Credenciais inválidas'}`);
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

        <h1 className={bebasNeue.className}>BEM-VINDO</h1>
        <h3 className={belanosima.className}>Entre para continuar assistindo</h3>

        <form onSubmit={handleLogin} className="loginForm">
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
            {loading ? 'Validando no banco...' : 'Entrar'}
          </button>

          <p className="loginText">
            Ainda não tem uma conta? <Link href="/sistemaCadastro">Cadastre-se</Link>
          </p>
        </form>

        {status && (
          <div className={`statusMessage ${status.startsWith('Sucesso') ? 'success' : 'error'}`}>
            {status}
          </div>
        )}
      </div>
    </main>
  );
}