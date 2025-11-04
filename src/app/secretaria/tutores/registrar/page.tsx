'use client';
import { useState } from 'react';
import { useTutores } from '@/hooks/use-tutores';
import toast from 'react-hot-toast';

export default function RegistrarTutor() {// 🧠 Hook personalizado 
  const { registrarTutor, loading } = useTutores();
  const [form, setForm] = useState({
    tipo_identificacion: 'rut',
    nombre: '',
    apellidos: '',
    rut_dni_pasaporte: '',
    direccion: '',
    telefono: '',
    correo: '',
    comuna: '',
    region: '',
    fecha_nacimiento: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {//
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => { // Evitar recarga de página
    e.preventDefault();
    try {
      await registrarTutor(form);
      setForm({
        tipo_identificacion: 'rut',
        nombre: '',
        apellidos: '',
        rut_dni_pasaporte: '',
        direccion: '',
        telefono: '',
        correo: '',
        comuna: '',
        region: '',
        fecha_nacimiento: '',
      });
    } catch {
      toast.error('No se pudo registrar el tutor');
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-gray-700 p-6 rounded-xl shadow-md">
      <h1 className="text-2xl font-bold mb-6 text-gray-200">Registrar Tutor</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Tipo de identificación</label>
          <select name="tipo_identificacion" value={form.tipo_identificacion} onChange={handleChange}
            className="border rounded w-full p-2 mt-1 text-gray-200 bg-gray-800">
            <option value="rut">RUT</option>
            <option value="dni">DNI</option>
            <option value="pasaporte">Pasaporte</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium">RUT/DNI/Pasaporte</label>
          <input name="rut_dni_pasaporte" value={form.rut_dni_pasaporte} onChange={handleChange}
            className="border rounded w-full p-2 mt-1" required />
        </div>
        <div>
          <label className="block text-sm font-medium">Nombre</label>
          <input name="nombre" value={form.nombre} onChange={handleChange}
            className="border rounded w-full p-2 mt-1" required />
        </div>
        <div>
          <label className="block text-sm font-medium">Apellidos</label>
          <input name="apellidos" value={form.apellidos} onChange={handleChange}
            className="border rounded w-full p-2 mt-1" required />
        </div>
        <div>
          <label className="block text-sm font-medium">Teléfono</label>
          <input name="telefono" value={form.telefono} onChange={handleChange}
            placeholder="+569XXXXXXXX" className="border rounded w-full p-2 mt-1" required />
        </div>
        <div>
          <label className="block text-sm font-medium">Correo</label>
          <input type="email" name="correo" value={form.correo} onChange={handleChange}
            className="border rounded w-full p-2 mt-1" required />
        </div>
        <div>
          <label className="block text-sm font-medium">Región</label>
          <input name="region" value={form.region} onChange={handleChange}
            className="border rounded w-full p-2 mt-1" required />
        </div>
        <div>
          <label className="block text-sm font-medium">Comuna</label>
          <input name="comuna" value={form.comuna} onChange={handleChange}
            className="border rounded w-full p-2 mt-1" required />
        </div>
        <div className="col-span-2">
          <label className="block text-sm font-medium">Dirección</label>
          <input name="direccion" value={form.direccion} onChange={handleChange}
            className="border rounded w-full p-2 mt-1" required />
        </div>
        <div>
          <label className="block text-sm font-medium">Fecha de nacimiento</label>
          <input type="date" name="fecha_nacimiento" value={form.fecha_nacimiento} onChange={handleChange}
            className="border rounded w-full p-2 mt-1" required />
        </div>

        <div className="col-span-2 flex justify-end mt-6">
          <button
            type="submit"
            disabled={loading}
            className={`px-5 py-2 rounded text-gray-50 font-medium ${
              loading ? 'bg-orange-300 cursor-not-allowed' : 'bg-orange-500 hover:bg-orange-600'
            } transition`}
          >
            {loading ? 'Registrando...' : 'Registrar Tutor'}
          </button>
        </div>
      </form>
    </div>
  );
}
