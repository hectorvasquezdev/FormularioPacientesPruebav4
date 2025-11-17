import { create } from "zustand";
import { devtools, persist } from 'zustand/middleware'
import { v4 as uuidv4 } from 'uuid';
import type { DraftPatient, Patient } from "./types";


// store de zustand
// almacen de datos de pacientes dentro de patient

type PatientState = {
    patients: Patient[] // inicializa la data brindada 
    activeId: Patient['id']
    addPatient: (data: DraftPatient) => void
    deletePatient: (id: Patient['id']) => void
    getPatientById: (id: Patient['id']) => void
    updatePatient: (data: DraftPatient) => void

}
//git remote add origin https://github.com/hectorvasquezdev/https://github.com/hectorvasquezdev/FormularioPacientesPruebav3


const createPatient = (patient: DraftPatient): Patient => {
    return { ...patient, id: uuidv4() }
}
// hook en produccion para manejar estados 
export const usePatientStore = create<PatientState>()(
    devtools(
        persist(
            (set) => ({
                patients: [],
                activeId: '',
                addPatient: (data) => {
                    const newPatient = { ...data, id: String(Date.now()) } // Assuming ID is generated here
                    set((state) => ({
                        patients: [...state.patients, newPatient]
                    }))
                },
                deletePatient: (id) => {
                    set((state) => ({
                        patients: state.patients.filter(patient => patient.id !== id)
                    }))
                },
                getPatientById: (id) => {
                    set(() => ({
                        activeId: id
                    }))
                },
                updatePatient: (data) => {
                    set((state) => ({
                        patients: state.patients.map(patient =>
                            patient.id === state.activeId ? { ...patient, ...data } : patient
                        ),
                        activeId: ''
                    }))
                }
            }),
            {
                name: 'patient-storage' // Name for localStorage persistence
            }
        )
    )
)