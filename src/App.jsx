import ScheduleForm from "./components/schedule-form"
import useAppointments from "./hooks/useAppointments"

function App() {
  const {
    appointments,
    handleAddAppointment,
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
        <h1> Sua agenda </h1>
      </div>
    </div>
  )
}

export default App
