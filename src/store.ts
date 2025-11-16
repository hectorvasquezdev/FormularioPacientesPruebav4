import { create } from "zustand";
import { v4 as uuidv4 } from 'uuid';
import type { DraftPatient, Patient } from "./types";


 // store de zustand
 // almacen de datos de pacientes dentro de patient

type PatientState = {
    patients: Patient [] // inicializa la data brindada 
    addPatient: (data: DraftPatient) => void

}


const createPatient = (patient: DraftPatient) : Patient => {
    return{...patient, id: uuidv4 ()} 
}
// hook en produccion para manejar estados 
export const usePatientStore =  create<PatientState>((set)=> ({
    patients: [],
    addPatient: (data) => {
        const newPatient = createPatient(data)
        set((state) => ({
            patients: [...state.patients, newPatient]
        }))
    }
}))