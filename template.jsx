import React, { useState, useEffect } from 'react';

const Template = () => {
  const [locais, setLocais] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLocais = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/locais');
        if (!response.ok) {
          throw new Error('A resposta da rede não foi boa. Verifique se a API (backend) está rodando.');
        }
        const jsonData = await response.json();
        setLocais(jsonData.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLocais();
  }, []);

  if (loading) {
    return <div className="status-container"><h1>Carregando dados...</h1></div>;
  }

  if (error) {
    return <div className="status-container"><h1>Erro ao buscar dados: {error}</h1></div>;
  }

  return (
    <div className="template-container-list">
      <div className="content-wrapper-list">
        <h1>Praças Esportivas de Foz do Iguaçu</h1>
        <div className="locais-grid">
          {locais.map((local) => (
            <div key={local.id} className="local-card">
              <h3>{local.local}</h3>
              <p><strong>Tipo:</strong> {local.tipo}</p>
              <p><strong>Bairro:</strong> {local.bairro || 'Não informado'}</p>
              <p><strong>Endereço:</strong> {local.endereco || 'Não informado'}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Template;
