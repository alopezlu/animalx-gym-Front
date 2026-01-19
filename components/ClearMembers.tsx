import React, { useState } from 'react';

const ClearMembers: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleClear = async () => {
    setStatus('loading');
    setErrorMsg(null);
    try {
      const res = await fetch('http://localhost:8080/members/clear', { method: 'POST' });
      if (!res.ok) throw new Error('Error en el backend al eliminar miembros');
      setStatus('success');
      setTimeout(() => setStatus('idle'), 2000);
    } catch (err: any) {
      setErrorMsg(err.message);
      setStatus('error');
    }
  };

  return (
    <div className="pt-16 lg:pt-0 flex flex-col items-center gap-6">
      <h2 className="text-3xl font-bold text-white mb-4">Eliminar Carga de Miembros</h2>
      <button
        className={`px-6 py-3 rounded-lg font-bold text-white transition-colors bg-red-600 hover:bg-red-700 disabled:bg-gray-600`}
        onClick={handleClear}
        disabled={status === 'loading'}
      >
        {status === 'loading'
          ? 'Eliminando...'
          : status === 'success'
          ? '¡Eliminación Exitosa!'
          : 'Eliminar todos los miembros del sistema'}
      </button>
      {status === 'error' && (
        <div className="text-red-400 font-mono mt-2">{errorMsg}</div>
      )}
      <p className="text-gray-400 text-center max-w-md mt-6">
        Esta acción eliminará todos los miembros cargados desde el backend. No puede deshacerse.
      </p>
    </div>
  );
};

export default ClearMembers;



