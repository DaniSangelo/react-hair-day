import Appointments from "./components/appointments";
import ScheduleForm from "./components/schedule-form"
import useAppointments from "./hooks/useAppointments"

function App() {
  const {
    appointments,
    handleAddAppointment,
    handleDeleteAppointment,
  } = useAppointments();

  return (
    <div className="grid grid-cols-[1fr_2fr] gap-8 p-30 min-h-screen">
      <div>
        <ScheduleForm
          onAddAppointment={handleAddAppointment}
          appointments={appointments}
        />
      </div>
      <div>
        <Appointments appointments={appointments} onDeleteAppointment={handleDeleteAppointment} />
      </div>
    </div>
  )
}

export default App
