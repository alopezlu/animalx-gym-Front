import React, { useEffect, useState } from 'react';

interface Member {
    id: number;
    nombre: string;
    correo: string;
    telefono: string | null;
    genero: string;
    edad: number;
    fechaNacimiento: string;
    dni: string | null;
    estadoCuota: string | null;
    diaPagarCuota: string | null;
    tipoPago: string | null;
    cuota: string | null;
}

const ConsultarMiembros: React.FC = () => {
    const [members, setMembers] = useState<Member[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [actionMessage, setActionMessage] = useState<string | null>(null);
    const [deleting, setDeleting] = useState<boolean>(false);
    const [deleteResult, setDeleteResult] = useState<string | null>(null);

    const fetchMembers = () => {
        setLoading(true);
        fetch('http://localhost:8080/members')
            .then((res) => {
                if (!res.ok) throw new Error('Error en la consulta al backend');
                return res.json();
            })
            .then(setMembers)
            .catch((e) => setError(e.message))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchMembers();
    }, []);

    const handleDeleteMembers = async () => {
        setDeleting(true);
        setDeleteResult(null);
        setActionMessage(null);
        setError(null);
        try {
            const res = await fetch('http://localhost:8080/members/clear', { method: 'DELETE' });
            if (res.status === 204) {
                setDeleteResult('¡Miembros eliminados correctamente!');
                setMembers([]); // Limpia la tabla en UI
            } else {
                const msg = await res.text();
                throw new Error(msg || 'No se pudo eliminar la carga de miembros.');
            }
        } catch (e: any) {
            setDeleteResult('Ocurrió un error al eliminar: ' + e.message);
        } finally {
            setDeleting(false);
        }
    };

    if (loading) return <div className="text-center py-20 text-gray-300">Cargando miembros...</div>;
    if (error) return <div className="text-center py-20 text-red-500">Error: {error}</div>;

    return (
        <div className="pt-16 lg:pt-0">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-white">Consultar Miembros</h2>
                <button
                    onClick={handleDeleteMembers}
                    disabled={deleting}
                    className="px-5 py-2 ml-2 rounded-lg bg-red-700 hover:bg-red-800 text-white font-bold disabled:bg-gray-700"
                >
                    {deleting ? 'Eliminando...' : 'Eliminar todos los miembros'}
                </button>
            </div>
            {deleteResult && <div className={`mb-4 font-bold ${deleteResult.startsWith('¡') ? 'text-green-400' : 'text-red-400'}`}>{deleteResult}</div>}
            <div className="overflow-x-auto bg-gray-900 rounded-xl border border-gray-800 shadow-xl">
                <table className="w-full text-left text-sm">
                    <thead className="bg-black text-gray-400 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-3">Nombre</th>
                            <th className="px-6 py-3">Correo</th>
                            <th className="px-6 py-3">Teléfono</th>
                            <th className="px-6 py-3">Género</th>
                            <th className="px-6 py-3">Edad</th>
                            <th className="px-6 py-3">Fecha Nac.</th>
                            <th className="px-6 py-3">DNI</th>
                            <th className="px-6 py-3">Estado Cuota</th>
                            <th className="px-6 py-3">Tipo Pago</th>
                            <th className="px-6 py-3">Cuota</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                        {members.length === 0 ? (
                            <tr>
                                <td colSpan={10} className="px-6 py-8 text-center text-gray-500 italic">No hay miembros para mostrar.</td>
                            </tr>
                        ) : members.map((m) => (
                            <tr key={m.id}>
                                <td className="px-6 py-2 text-white font-medium">{m.nombre}</td>
                                <td className="px-6 py-2 text-gray-300">{m.correo}</td>
                                <td className="px-6 py-2 text-gray-300">{m.telefono ?? '-'}</td>
                                <td className="px-6 py-2 text-gray-300">{m.genero}</td>
                                <td className="px-6 py-2 text-gray-300">{m.edad}</td>
                                <td className="px-6 py-2 text-gray-300">{m.fechaNacimiento}</td>
                                <td className="px-6 py-2 text-gray-300">{m.dni ?? '-'}</td>
                                <td className="px-6 py-2 text-gray-300">{m.estadoCuota ?? '-'}</td>
                                <td className="px-6 py-2 text-gray-300">{m.tipoPago ?? '-'}</td>
                                <td className="px-6 py-2 text-gray-300">{m.cuota ?? '-'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ConsultarMiembros;
