import { periods } from "../periods";
import SunHorizon from "../assets/icons/SunHorizon.svg?react";
import CloudSun from "../assets/icons/CloudSun.svg?react";
import MoonStars from "../assets/icons/MoonStars.svg?react";
import Trash from "../assets/icons/Trash.svg?react";
import type { Appointment } from "../models/appointment";
import DataPicker from "./ui/date-picker";
import { useState } from "react";

type AppointmentProps = {
    appointments: Appointment[];
    onDeleteAppointment: (id: string) => void;
}

const Appointments = ({ appointments, onDeleteAppointment }: AppointmentProps) => {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  function handleSetSelectedDate(date: string) {
    if (date) {
      setSelectedDate(date);
    }
  }

  function handleDeleteAppointment(id: string) {
    onDeleteAppointment(id);
  }

  return (
      <div className="p-10 overflow-x-hidden">
        <div
          className={`
            flex
            justify-between
          `}
        >
          <div>
            <h2 className="text-2xl font-bold"> Sua Agenda </h2>
            <p className="text-gray-300 text-sm"> Consulte os seus cortes de cabelo agendados por dia </p>
          </div>

          <DataPicker selectedDate={selectedDate} onSelectedDate={handleSetSelectedDate} align="right"/>
            
        </div>
        {
          periods.map((period, idxPeriod) => {
            const initialHour = period.hours[0]
            const finalHour = period.hours[period.hours.length - 1]
            const labelPeriod = period.name
            const Icon = period.name == "Manhã"
                ? SunHorizon
                : period.name === "Tarde"
                  ? CloudSun
                  : MoonStars;
            return (
                <div
                  key={`${idxPeriod}_${period.name}`}
                  className={`
                    border border-gray-300
                    rounded-md  
                    my-4
                  `}
                >
                  {/* CARD HEADER */}
                  <div
                    className={`
                      p-2
                      flex
                      justify-between
                      border-b
                      border-b-gray-300
                    `}
                  >
                    <div
                      className={`
                        flex
                        gap-4
                        text-gray-300
                        text-sm
                      `}
                    >
                      <Icon className="w-5 h-5 fill-yellow-600"/>
                      <p>
                        {labelPeriod}
                      </p>
                    </div>
                    <p
                      className={`
                        text-sm
                        text-gray-300
                      `}
                    >
                      {`${initialHour}h-${finalHour}h`}
                    </p>
                  </div>
                  {/* CONTENT */}
                  {
                    (() => {
                      const filteredAppointments = appointments
                        .filter((appointment) => {
                          return appointment.date == selectedDate && appointment.hour >= initialHour && appointment.hour <= finalHour
                        })
                        .sort((a,b) => {
                          return a.hour > b.hour ? 1 : -1
                        })

                      if (filteredAppointments.length === 0) {
                        return (
                          <div className="p-4 text-gray-400 text-sm italic">
                            Nenhum agendamento para este período
                          </div>
                        )
                      }

                      return filteredAppointments.map((appointment, idxAppointment) => {
                        const TrashIcon = Trash
                        return (
                          <div
                            key={`${idxAppointment}_${appointment.hour}`}
                            className={`
                              flex
                              justify-between
                              items-center
                            `}
                          >
                            <div
                              className={`
                                flex
                                p-4
                                gap-10
                                text-gray-200
                                `}
                            >
                              <p>{appointment.hour}</p>
                              <p>{appointment.clientName}</p>
                            </div>
                            <button
                              className="p-4 cursor-pointer"
                              onClick={() => handleDeleteAppointment(appointment.id)}
                            >
                              <TrashIcon className="w-5 h-5 fill-yellow-600 hover:fill-yellow-300"/>
                            </button>
                          </div>
                        )
                      })
                    })()
                  }
                </div>
            )
          }) // periods.map END
        }
      </div>
    );
}
 
export default Appointments;