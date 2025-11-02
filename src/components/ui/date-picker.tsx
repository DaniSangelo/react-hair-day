import { useState } from "react";
import { DayPicker, getDefaultClassNames } from "react-day-picker";
import { ptBR } from "react-day-picker/locale";
import "react-day-picker/dist/style.css";
import CaretDown from '../../assets/icons/CaretDown.svg?react'
import CalendarBlank from '../../assets/icons/CalendarBlank.svg?react'
import dayjs from "dayjs";
import "dayjs/locale/pt-br";

dayjs.locale("pt-br");

type Props = {
    selectedDate: string | null;
    onSelectedDate: (date: string) => void;
    align: "left" | "right";
}

const DataPicker = ({ selectedDate, onSelectedDate, align = 'left' }: Props) => {
    const [isOpen, setIsOpen] = useState(false)

    function handleOpenDatePicker() {
        setIsOpen(prev => !prev)
    }

    function handleSelectDay(date: Date | undefined) {
        if (!date) return;

        const formatted = dayjs(date).format("YYYY-MM-DD");
        onSelectedDate(formatted);
        setIsOpen(false);
    }

    const displayDate = selectedDate
        ? dayjs(selectedDate, "YYYY-MM-DD").format("DD/MM/YYYY")
        : dayjs().format("DD/MM/YYYY");

    const Icon = CaretDown;
    const Icon2 = CalendarBlank;
    const todayDate = new Date();
    todayDate.setHours(0, 0, 0, 0);

    return (
        <div
        className={`
            relative
        `}
        >
            <button
                id="data"
                type="button"
                onClick={handleOpenDatePicker}
                className={
                `
                    flex items-center justify-between
                    rounded-md
                    border
                    border-gray-500
                    text-gray-200
                    w-full
                    h-10
                    px-3
                    font-normal
                    cursor-pointer
                    mb-4
                    mt-2
                `
                }
            >
                <div
                    className={`
                        flex items-center gap-2
                    `}
                >
                    <Icon2 className="w-5 h-5 fill-yellow-600"/>
                    { displayDate }
                </div>

                <Icon className="w-5 h-5 fill-gray-300"/>
            </button>
            {
                isOpen && (
                    <div
                        className={`
                            absolute
                            top-full ${align == 'left' ? 'left-0' : 'right-0'} mt-1
                            bg-gray-800
                            p-3
                            rounded-md
                            shadow-lg
                            border border-gray-500
                            z-50
                            pointer-events-auto
                            w-max
                            max-w-[90vw]
                            overflow-hidden
                        `
                    }>
                        <DayPicker
                            defaultMonth={
                                selectedDate
                                    ? dayjs(selectedDate, "YYYY-MM-DD").toDate()
                                    : new Date()   
                            }
                            locale={ptBR}
                            mode="single"
                            disabled={(date) => date < todayDate || date.getDay() === 0}
                            // showOutsideDays
                            onSelect={handleSelectDay}
                            selected={selectedDate ? dayjs(selectedDate, "YYYY-MM-DD").toDate() : undefined}
                            classNames={{
                                today: `border-amber-500`,
                                selected: `text-gray-900 font-bold bg-amber-500 rounded-full`,
                                root: `${getDefaultClassNames().root} shadow-lg p-5`,
                                chevron: `${getDefaultClassNames().chevron} fill-amber-500`,
                                day: `${getDefaultClassNames().day} text-gray-200`,
                                caption_label: `${getDefaultClassNames().caption_label} text-gray-200`,
                                button_next: `${getDefaultClassNames().button_next} fill-green-400`
                            }}
                            styles={{
                                caption_label: { color: "#facc15" },
                                day: { borderRadius: "50%" },
                            }}
                            // modifiersClassNames={{
                            //     selected: "bg-black text-yellow-400 rounded-full",
                            //     today: "text-yellow-400 font-bold",
                            //     disabled: "text-gray-600 opacity-40",
                            // }}
                        />
                    </div>
                )
            }
        </div>
    );
}

export default DataPicker;