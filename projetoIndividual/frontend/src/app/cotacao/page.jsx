'use client';
import { useState } from 'react';

export default function CotacaoPage() {
  const [form, setForm] = useState({
    empresa: '',
    cnpj: '',
    email: '',
    whatsapp: '',
    produtos: ''
  });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/cotacao', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      alert(data.mensagem || 'Cotação enviada com sucesso!');
      setForm({ empresa: '', cnpj: '', email: '', whatsapp: '', produtos: '' });
    } catch (error) {
      alert('Erro ao enviar cotação. Tente novamente.');
    }
  };

  return (
    <div
      style={{
        backgroundImage: `url('/fundocotacao.jpg')`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        paddingTop: '80px', 
        paddingBottom: '20px',                     // espaço abaixo do navbar
        paddingLeft: '1rem',
        paddingRight: '1rem',
        display: 'flex',
        justifyContent: 'center', // centraliza horizontalmente
      }}
    >
      <div
        style={{
          maxWidth: 700,
          width: '100%',
          background: '#fff8f0',
          padding: '2rem 3rem',
          borderRadius: 12,
          boxShadow: '0 6px 20px rgb(0 0 0 / 0.1)',
        }}
      >
        <h1 style={{ textAlign: 'center', marginBottom: '2rem', color: '#F#141414' }}>
          Solicitar Cotação
        </h1>
        <form
          onSubmit={handleSubmit}
          style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
        >
          {['empresa', 'cnpj', 'email', 'whatsapp', 'produtos'].map(field => (
            <div key={field} style={{ display: 'flex', flexDirection: 'column' }}>
              <label
                htmlFor={field}
                style={{ marginBottom: 6, fontWeight: '600', color: '#333' }}
              >
                {field === 'cnpj' ? 'CNPJ (opcional)' : field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
              {field === 'produtos' ? (
                <textarea
                  id={field}
                  name={field}
                  rows={4}
                  placeholder="Descreva os produtos que deseja cotar..."
                  style={{
                    padding: '10px 12px',
                    borderRadius: 8,
                    border: '1px solid #ccc',
                    fontSize: 16,
                    resize: 'vertical',
                    transition: 'border-color 0.3s',
                  }}
                  value={form[field]}
                  onChange={handleChange}
                  required={field !== 'cnpj'}
                />
              ) : (
                <input
                  id={field}
                  type={field === 'email' ? 'email' : 'text'}
                  name={field}
                  placeholder={`Digite seu ${field}`}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 8,
                    border: '1px solid #ccc',
                    fontSize: 16,
                    transition: 'border-color 0.3s',
                  }}
                  value={form[field]}
                  onChange={handleChange}
                  required={field !== 'cnpj'}
                />
              )}
            </div>
          ))}
          <button
            type="submit"
            style={{
              backgroundColor: '#FF8C00',
              color: 'white',
              border: 'none',
              padding: '12px 0',
              fontSize: 18,
              fontWeight: 'bold',
              borderRadius: 8,
              cursor: 'pointer',
              transition: 'background-color 0.3s',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#e67e00')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#FF8C00')}
          >
            Enviar
          </button>
        </form>
      </div>
    </div>
  );
}
