import pool from '@/src/lib/db';
import { NextResponse } from 'next/server';

// 1. MÉTODO GET - BUSCAR TODOS OS CONTATOS 
export async function GET() {
  try {
    const [rows] = await pool.execute('SELECT * FROM usuario ORDER BY id DESC');
    return NextResponse.json(rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Erro ao buscar usuários' }, { status: 500 });
  }
}

// 2. MÉTODO POST - CRIAR UM NOVO CONTATO
export async function POST(request) {
  try {
    const { nome_completo, email, senha } = await request.json();
    if (!nome_completo || !email) {
      return NextResponse.json({ error: 'Nome e Email são obrigatórios' }, { status: 400 });
    }
    const query = 'INSERT INTO usuario (nome_completo, email, senha) VALUES (?, ?, ?)';
    const [result] = await pool.execute(query, [nome_completo, email, senha]);
    
    return NextResponse.json({ message: 'Criado!', id: result.insertId }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao criar usuário' }, { status: 500 });
  }
}

// 3. MÉTODO PUT - ATUALIZAR CONTATO
export async function PUT(request) {
  try {
    
    const { id, nome_completo, email, senha} = await request.json();

    if (!id || !nome_completo || !email) {
      return NextResponse.json({ error: 'ID, Nome e Email são obrigatórios' }, { status: 400 });
    }

    const query = 'UPDATE usuario SET nome_completo = ?, email = ?, senha = ? WHERE id = ?';
    await pool.execute(query, [nome_completo, email, senha, id]);

    return NextResponse.json({ message: 'Usuário atualizado com sucesso!' });
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao atualizar usuário' }, { status: 500 });
  }
}

// 4. MÉTODO DELETE - EXCLUIR CONTATO
export async function DELETE(request) {
  try {
    
    const { id } = await request.json();

    if (!id) {
      return NextResponse.json({ error: 'O ID é obrigatório para exclusão' }, { status: 400 });
    }
    
    await pool.execute('DELETE FROM usuario WHERE id = ?', [id]);
    return NextResponse.json({ message: 'Usuário excluído com sucesso!' });
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao excluir usuário' }, { status: 500 });
  }
}