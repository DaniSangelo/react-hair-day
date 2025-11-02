import type { Appointment } from "./appointment";

export type AppointmentsProps = {
    appointments: Appointment[];
    onDeleteAppointment: (id: string) => void;
};

export type ScheduleFormProps = {
    onAddAppointment: (appointment: Appointment) => void;
    appointments: Appointment[];
};

export type DatePickerProps = {
    selectedDate: string | null;
    onSelectedDate: (date: string) => void;
    align: "left" | "right";
};
