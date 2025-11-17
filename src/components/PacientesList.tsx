import { usePatientStore } from "../store"
import PatientsDetails from "./PatientsDetails"



export default function PacientesList() {


  const patients = usePatientStore((state) => state.patients)

  return (

    <div className="md:w-1/2 lg:3/5 md:h-screen overflow-scroll">
      {patients.length ? (

        <>
          <h2 className="font-black text-3xl text-center"> Listado de Pacientes </h2>
          <p className="text-xl mt-5 mb-10 text-center">
            administra tus {''}
            <span className="text-indigo-600 font-bold"> pacientes y citas</span>
          </p>

          {patients.map ( patient => (
            <PatientsDetails
            key={patient.id}
            patient={patient}
            />

          ))}
        </>

      ) : (
        <>
          <h2 className="font-black text-3xl text-center"> no hay pacientes</h2>
          <p className="text-xl mt-05 mb-10 text-center">
            comienza agregando pacientes {''}
            <span className="text-indigo-600 font-bold"> y apareceran en este lugar </span>
          </p>
        </>
      )}
    </div>
  )
}
