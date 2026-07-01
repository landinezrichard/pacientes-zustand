import { toast } from 'react-toastify';
import type { Patient } from "../types";
import PatientDetailItem from "./PatientDetailItem";
import { usePatientStore } from "../store.ts";

type PatientDetailsProps = {
  patient: Patient;
};

export default function PatientDetails({ patient }: PatientDetailsProps) {

  const deletePatient = usePatientStore((state) => state.deletePatient);
  const getPatientById = usePatientStore((state) => state.getPatientById);

  const handleDelete = () => {
    deletePatient(patient.id);
    toast("Paciente eliminado", {
      type: "error"
    });
  };

  return (
    <div className="mx-5 my-10 bg-white shadow-md px-5 py-10 rounded-xl">
      <PatientDetailItem label="ID" data={patient.id} />
      <PatientDetailItem label="Nombre" data={patient.name} />
      <PatientDetailItem label="Propietario" data={patient.caretaker} />
      <PatientDetailItem label="Email" data={patient.email} />
      <PatientDetailItem label="Fecha Alta" data={patient.date? patient.date.toString() : ''} />
      <PatientDetailItem label="Síntomas" data={patient.symptoms} />

      <div className="flex justify-between flex-col lg:flex-row gap-3 mt-10">
        <button
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-10 rounded-lg cursor-pointer"
          type="button"
          onClick={() => getPatientById(patient.id)}
        >
          Editar
        </button>
        <button
          className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-10 rounded-lg cursor-pointer"
          type="button"
          onClick={handleDelete}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}
