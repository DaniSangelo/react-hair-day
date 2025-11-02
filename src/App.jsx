import ScheduleForm from "./components/schedule-form"

function App() {
  return (
    <div className="grid grid-cols-[1fr_2fr] gap-8 p-30 min-h-screen">
      <div>
        <ScheduleForm />
      </div>
      <div>
        <h1> Sua agenda </h1>
      </div>
    </div>
  )
}

export default App
