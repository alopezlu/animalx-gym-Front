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

    useEffect(() => {
        fetch('http://localhost:8080/members')
            .then((res) => {
                if (!res.ok) throw new Error('Error en la consulta al backend');
                return res.json();
            })
            .then(setMembers)
            .catch((e) => setError(e.message))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="text-center py-20 text-gray-300">Cargando miembros...</div>;
    if (error) return <div className="text-center py-20 text-red-500">Error: {error}</div>;

    return (
        <div className="pt-16 lg:pt-0">
            <h2 className="text-3xl font-bold text-white mb-6">Consultar Miembros</h2>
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
                        {members.map((m) => (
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

