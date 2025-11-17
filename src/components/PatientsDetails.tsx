import {toast} from 'react-toastify'
import { Patient } from "../types"
import PatientDetailsItem from "./PatientDetailsItem"
import { usePatientStore } from "../store"

type PatientDetailsProps = {
    patient: Patient
}
export default function PatientsDetails({ patient }: PatientDetailsProps) {

    const deletePatient = usePatientStore((state) => state.deletePatient)
    const getPatientById = usePatientStore((state) => state.deletePatient)

    const handleClick = () => {
        deletePatient(patient.id)
        toast('Paciente Eliminado Correctamente', {
            type: 'error'
        })
    }

    return (
        <div className="mx-5 my-10 px-5 bg-white shadow-md rounded-xl">
            <PatientDetailsItem label="ID" data={patient.id} />
            <PatientDetailsItem label="Nombre" data={patient.name} />
            <PatientDetailsItem label="Propietario" data={patient.caretaker} />
            <PatientDetailsItem label="Email" data={patient.email} />
            <PatientDetailsItem label="Fecha Alta" data={patient.date.toString()} />
            <PatientDetailsItem label="Sintomas" data={patient.symptoms} />


            <div className="flex flex-col md:flex-row justify-between mt-10">
                <button
                    type="button"
                    className="py-2 px-10 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase rounded-lg"
                    onClick={() => getPatientById(patient.id)}
                >Editar</button>

                <button
                    type="button"
                    className="py-2 px-10 bg-red-600 hover:bg-red-700 text-white font-bold uppercase rounded-lg"
                    onClick={handleClick}
                >Eliminar</button>
            </div >
        </div >
    )
}

// se crea un componente para la generacion del listado, se jala la informacion del mismo 