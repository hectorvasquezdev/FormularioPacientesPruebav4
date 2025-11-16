import { usePatientStore } from "../store"
export default function PacientesList() {


  const patients = usePatientStore(state => state.patients)
  console.log( patients);
  
  return (
    <div>PacientesList</div>
  )
}
