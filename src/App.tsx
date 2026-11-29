import React, { useState } from 'react';
import Produto from './components/Produtos';
import './App.css';

interface ProdutoItem {
  id: number;
  descricao: string;
  preco: number;
  disponivel: boolean;
}

function App() {
  const [produtos] = useState<ProdutoItem[]>([
    { id: 1, descricao: 'Impressora Epson', preco: 234, disponivel: true },
    { id: 2, descricao: 'Impressora Brother', preco: 367, disponivel: false },
    { id: 3, descricao: 'Impressora HP', preco: 180, disponivel: true },
    { id: 4, descricao: 'Impressora Samsung', preco: 400, disponivel: false }
  ]);

  const [produtoSelecionado, setProdutoSelecionado] = useState<ProdutoItem | null>(null);

  const addToCart = (id: number): void => {
    alert(`Produto com o id ${id} adicionado ao carrinho`);
    setProdutoSelecionado(null);
  };

  return (
    <div style={{ 
      padding: '40px 20px', 
      fontFamily: 'Segoe UI, Arial, sans-serif', 
      maxWidth: '950px', 
      margin: '0 auto',
      textAlign: 'center',
      backgroundColor: '#ffffff',
      color: '#333333'
    }}>
      <h2 style={{ color: '#f5b82e', fontWeight: 'normal', fontSize: '22px', marginBottom: '35px' }}>
        Loja Bytedance - Produtos informáticos
      </h2>

      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center', fontSize: '15px' }}>
        <thead>
          <tr>
            <th style={{ padding: '14px', fontWeight: 'bold' }}>Id</th>
            <th style={{ padding: '14px', fontWeight: 'bold' }}>Descrição</th>
            <th style={{ padding: '14px', fontWeight: 'bold' }}>Preço</th>
            <th style={{ padding: '14px' }}></th>
          </tr>
        </thead>
        <tbody>
          {produtos.map((prod) => (
            <tr key={prod.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
              <td style={{ padding: '14px' }}>{prod.id}</td>
              <td style={{ padding: '14px' }}>{prod.descricao}</td>
              <td style={{ padding: '14px' }}>{prod.preco}</td>
              <td style={{ padding: '14px' }}>
                <button
                  disabled={!prod.disponivel}
                  onClick={() => setProdutoSelecionado(prod)}
                  style={{
                    backgroundColor: '#218858',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '7px 14px',
                    opacity: prod.disponivel ? 1 : 0.65,
                    cursor: prod.disponivel ? 'pointer' : 'not-allowed',
                    fontSize: '14px'
                  }}
                >
                  Ver
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {produtoSelecionado && (
        <Produto 
          produto={produtoSelecionado} 
          onAddToCart={addToCart} 
        />
      )}
    </div>
  );
}

export default App;
