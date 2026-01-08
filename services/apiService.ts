
import { GymMember } from '../types';

const LOCAL_STORAGE_KEY = 'gymMembers';

// --- Funciones de Ayuda para LocalStorage ---
const getStoredMembers = (): GymMember[] => {
    try {
        const storedData = localStorage.getItem(LOCAL_STORAGE_KEY);
        return storedData ? JSON.parse(storedData) : [];
    } catch (error) {
        console.error("Error al leer miembros desde localStorage:", error);
        return [];
    }
};

const setStoredMembers = (members: GymMember[]) => {
    try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(members));
    } catch (error) {
        console.error("Error al guardar miembros en localStorage:", error);
    }
};

// --- Funciones de API (ahora interactuando con localStorage) ---

export const sendEmail = async (payload: {to: string; subject: string; body: string}) => {
    console.log("Simulación de envío de correo a:", payload.to);
    // Simula un retraso de red
    await new Promise(resolve => setTimeout(resolve, 500)); 
    // Muestra una alerta para mejorar la experiencia del usuario
    alert(`Correo simulado enviado a ${payload.to}:\n\nAsunto: ${payload.subject}\nCuerpo: ${payload.body}`);
    return { success: true };
};

export interface SyncResult {
    success: boolean;
    error?: string;
}

// Sincroniza los miembros del Excel con los datos en localStorage
export const syncMembersWithBackend = async (newMembers: Omit<GymMember, 'Id'>[]): Promise<SyncResult> => {
    try {
        const existingMembers = getStoredMembers();
        const memberMap = new Map(existingMembers.map(m => [m.DNI, m]));

        let nextId = Math.max(0, ...existingMembers.map(m => (typeof m.Id === 'string' && m.Id.startsWith('local-')) ? parseInt(m.Id.split('-')[1]) : 0)) + 1;

        newMembers.forEach(newMember => {
            if (newMember.DNI && memberMap.has(newMember.DNI)) {
                // Actualiza miembro existente
                const existingMember = memberMap.get(newMember.DNI)!;
                Object.assign(existingMember, newMember);
            } else {
                // Agrega nuevo miembro
                const memberWithId: GymMember = {
                    ...newMember,
                    Id: `local-${nextId++}` // Usa un ID local único
                };
                memberMap.set(memberWithId.DNI, memberWithId);
            }
        });

        const updatedMembers = Array.from(memberMap.values());
        setStoredMembers(updatedMembers);

        // Simula un retraso de red
        await new Promise(resolve => setTimeout(resolve, 300));
        return { success: true };

    } catch (error: any) {
        console.error('Error al sincronizar miembros con localStorage:', error);
        return { success: false, error: error.message };
    }
};

// Obtiene todos los miembros desde localStorage
export const fetchMembers = async (): Promise<GymMember[]> => {
     // Simula un retraso de red
    await new Promise(resolve => setTimeout(resolve, 200)); 
    return getStoredMembers();
};
