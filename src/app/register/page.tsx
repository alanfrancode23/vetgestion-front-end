'use client';
import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';

export default function RegisterPage() {
  const { register } = useAuth();
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [rol, setRol] = useState('secretaria');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await register({ correo, password, rol });
      alert('Registro exitoso');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Error al registrar');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 shadow-lg rounded w-96">
        <h2 className="text-2xl font-semibold mb-6 text-center">Registrar Usuario</h2>
        <input
          type="email"
          placeholder="Correo"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          className="border p-2 w-full mb-4 rounded"
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 w-full mb-4 rounded"
          required
        />
        <select
          value={rol}
          onChange={(e) => setRol(e.target.value)}
          className="border p-2 w-full mb-4 rounded"
        >
          <option value="veterinario">Veterinario</option>
          <option value="secretaria">Secretaria</option>
        </select>
        <button type="submit" className="bg-green-500 text-white p-2 rounded w-full hover:bg-green-600">
          Crear cuenta
        </button>
      </form>
    </div>
  );
}
