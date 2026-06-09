'use client';
import { Bebas_Neue, Belanosima } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import './globals.css';
import { useState , type FormEvent} from 'react';


const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
});

const belanosima = Belanosima({
  weight: '400',
  subsets: ['latin'],
});


export default function Cadastro() {

  const [formData, setFormData] = useState({
    nome_completo: '',
    email: '',
    senha: '',
  });
  const [status, setStatus] = useState('');

 const handleSubmit = async (
  e: FormEvent<HTMLFormElement>
) => {
    e.preventDefault();
    setStatus('Enviando...');

    try {
      // Envia os dados para a API interna
      const response = await fetch('/api/cadastro', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('Sucesso!!! Contato cadastrado no Banco de dados.');
        // Limpa o formulário
        setFormData({ nome_completo: '', email: '', senha: ''});
      } else {
        setStatus(`Erro: ${data.error}`);
      }
    } catch (error) {
      setStatus('Erro de conexão com o servidor.');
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
        <h1 className={bebasNeue.className}>CRIAR CONTA</h1>
        <h3 className={belanosima.className}>Junte-se a melhor plataforma de streaming</h3>

        <form onSubmit={handleSubmit} className="signupForm">
          <label className={belanosima.className}>
            Nome Completo
            <input className={belanosima.className}type="text" placeholder="Seu nome"
            value={formData.nome_completo} 
            required
            onChange={(e) => setFormData({...formData, nome_completo: e.target.value})}/>
          </label>

          <label className={belanosima.className}>
            Email
            <input className={belanosima.className} type="email" placeholder="seu@email.com"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </label>

          <label className={belanosima.className}>
            Senha
            <input className={belanosima.className} type="password" placeholder="Digite uma senha forte" 
            value={formData.senha}
            onChange={(e) => setFormData({...formData, senha: e.target.value})}
            />
          </label>


          <button type="submit">Criar Conta</button>

          <p className="loginText">
            Já tem uma conta? <Link href="/login">Faça Login</Link>
          </p>
        </form>
      </div>
    </main>
  );
}