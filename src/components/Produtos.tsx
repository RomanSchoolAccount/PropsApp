import React from 'react';

interface ProdutoItem {
  id: number;
  descricao: string;
  preco: number;
  disponivel: boolean;
}

interface ProdutoProps {
  produto: ProdutoItem;
  onAddToCart: (id: number) => void;
}

function Produto({ produto, onAddToCart }: ProdutoProps) {
  return (
    <div style={{ 
      marginTop: '40px', 
      textAlign: 'center',
      fontFamily: 'Segoe UI, Arial, sans-serif',
      color: '#333'
    }}>
      <h2 style={{ marginBottom: '10px', fontSize: '22px' }}>Ficha de produto</h2>
      <p style={{ margin: '4px 0' }}>Id: {produto.id}</p>
      <p style={{ margin: '4px 0' }}>Descricao: {produto.descricao}</p>
      <p style={{ margin: '4px 0' }}>Preço: {produto.preco}</p>

      <button 
        onClick={() => onAddToCart(produto.id)}
        style={{
          marginTop: '12px',
          padding: '10px 24px',
          backgroundColor: '#218858',
          color: '#fff',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          fontSize: '15px'
        }}
      >
        Adicionar ao carrinho
      </button>
    </div>
  );
}

export default Produto;
