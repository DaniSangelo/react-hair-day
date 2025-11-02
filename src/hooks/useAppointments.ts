import useLocalStorage from "use-local-storage";
import type { Appointment } from "../models/appointment";

const useAppointments = () => {
    const [appointments, setAppointments] = useLocalStorage<Appointment[]>("appointments", [])

    function handleAddAppointment(appointment: Appointment) {
        setAppointments([...appointments, appointment])
    }

    function handleDeleteAppointment(id: string) {
        const nonExcludedAppointments = appointments.filter((appointment) => appointment.id !== id);
        setAppointments(nonExcludedAppointments)
    }

    return (
        {
            appointments,
            handleAddAppointment,
            handleDeleteAppointment,
        }
    );
}
 
export default useAppointments;