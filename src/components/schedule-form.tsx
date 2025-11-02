import { useState } from "react";
import { periods } from "../periods";
import UserSquare from "../assets/icons/UserSquare.svg?react";
import DatePicker from "./ui/date-picker";
import type { Appointment } from "../models/appointment";

type AppointmentProps = {
    onAddAppointment: (appointment: Appointment) => void;
    appointments: Appointment[];
}

const ScheduleForm = ({ onAddAppointment, appointments }: AppointmentProps) => {
    const [selectedHour, setSelectedHour] = useState<string | null>(null);
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [clientName, setClientName] = useState<string>("");

    function handleHourSelect(hour: string) {
        if (selectedHour === hour) {
            setSelectedHour(null)
        } else {
            setSelectedHour(hour);
        }
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        if (!selectedDate || !selectedHour || !clientName) return;

        onAddAppointment({
            id: Math.random().toString(36).substring(2,9),
            date: selectedDate,
            hour: selectedHour,
            clientName: clientName
        })
        cleanFormData();
    }

    function handleSetSelectedDate(date: string) {
        if (date) {
            setSelectedDate(date);
        }
    }

    const cleanFormData = () => {
        setSelectedDate(null);
        setSelectedHour(null);
        setClientName("");
    }

    const UserSquareIcon = UserSquare;

    return (
        <div className="bg-gray-700 p-10 rounded-lg">
            <h2 className={`
                font-bold
                text-2xl
            `}>
                Agende um atendimento
            </h2>
            <p className={`
                text-gray-300
                text-sm    
            `}>
                Selecione data, horário e informe o nome do cliente para criar o agendamento
            </p>
            <form onSubmit={ handleSubmit }>
                <p
                    className={`
                        text-md
                        font-bold
                        text-gray-200
                        mt-4
                    `}
                >
                    Data
                </p>
                <DatePicker
                    selectedDate={selectedDate}
                    onSelectedDate={handleSetSelectedDate}
                    align="left"
                />
                <p className="text-md font-bold text-gray-200 mb-2">
                    Horários
                </p>
                <div className="mb-8">
                    {
                        periods.map((period,idx) => {
                            return (
                                    <div key={idx}>
                                        <div
                                            key={`${idx}_${period.name}`}
                                            className={`
                                                text-sm
                                                text-gray-300
                                                mb-2
                                                mt-1
                                            `}
                                        >
                                            {period.name}
                                        </div>
                                        {
                                            period.hours.map((hour) => {
                                                return (
                                                    <button
                                                        key={`${idx}_${hour}`}
                                                        onClick={() => handleHourSelect(hour)}
                                                        disabled={appointments.some(appointment => appointment.hour === hour && appointment.date === selectedDate)}
                                                        type="button"
                                                        className={`
                                                            bg-gray-600
                                                            p-2
                                                            m-1
                                                            ${selectedHour === hour ? 'text-yellow-400' : 'text-gray-200'}
                                                            ${selectedHour === hour ? 'border border-yellow-400' : 'border-none'}
                                                            hover:bg-gray-500
                                                            rounded-sm
                                                            min-w-20
                                                            disabled:not-hover
                                                            disabled:pointer-events-none
                                                            disabled:opacity-30
                                                            `
                                                        }
                                                    >
                                                        {hour}
                                                    </button>
                                                )

                                            })
                                        }
                                    </div>
                                )
                            })
                    }
                </div>
                <div>
                    <label
                        className={`
                            flex
                            flex-col
                            text-md
                            font-bold
                            text-gray-200
                        `}
                        htmlFor="cliente"
                    >
                        Cliente
                        <div className="relative mt-2">
                            <UserSquareIcon
                                className={`
                                    absolute
                                    top-1/2
                                    transform -translate-y-1/2
                                    left-2
                                    pointer-events-none
                                    w-5 h-5
                                    fill-yellow-600
                                `}
                            />
                            <input
                                type="text"
                                id="cliente"
                                value={clientName}
                                placeholder="Nome do cliente"
                                onChange={(e) => setClientName(e.target.value)}
                                className={`
                                    p-2
                                    pl-8
                                    text-gray-200
                                    border
                                    rounded-md
                                    border-gray-500
                                    focus:border-yellow-400
                                    text-lg
                                    font-normal
                                    w-full
                                `}
                            />
                        </div>
                    </label>
                </div>

                <button
                    type="submit"
                    disabled={!selectedHour || !selectedDate || !clientName}
                    className={`
                        mt-8
                        bg-yellow-400
                        w-full
                        rounded-sm
                        p-4
                        text-gray-900
                        font-bold
                        text-md
                        hover:bg-yellow-300
                        cursor-pointer
                        disabled:opacity-30
                        disabled:not-hover
                        disabled:pointer-events-none
                    `}
                >
                    Agendar
                </button>
            </form>
      </div>
    );
}

export default ScheduleForm;