type PatientDetailsProps = {
    label: string
    data: string
}

export default function PatientDetailsItem({label,data}: PatientDetailsProps) {

  return (
    <p className="font-bold mb-3 terxt-gray-700  uppercase"> {label}: {''}
            <span className="font-normal normal-case"> {data}</span>
        </p>
  )
}
