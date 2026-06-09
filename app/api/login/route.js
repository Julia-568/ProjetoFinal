import pool from '@/src/lib/db';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { email, senha } = await request.json();

    if (!email || !senha) {
      return NextResponse.json({ error: 'Email e senha são obrigatórios' }, { status: 400 });
    }

    const [rows] = await pool.execute(
      'SELECT id, nome_completo, email FROM usuario WHERE email = ? AND senha = ? LIMIT 1',
      [email, senha]
    );

    const users = Array.isArray(rows) ? rows : [];
    const user = users[0];

    if (!user) {
      return NextResponse.json({ error: 'Credenciais inválidas' }, { status: 401 });
    }

    return NextResponse.json({ user });
  } catch (error) {
    console.error('POST /api/login error:', error);
    return NextResponse.json({ error: error?.message || 'Erro ao autenticar usuário' }, { status: 500 });
  }
}
