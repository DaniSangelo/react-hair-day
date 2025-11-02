import { periods } from "../periods";

const ScheduleForm = () => {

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
            <form >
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
                <input type="date" />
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
                                                        type="button"
                                                        className={`
                                                            bg-gray-600
                                                            p-2
                                                            m-1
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
                            
                            <input
                                type="text"
                                id="cliente"
                                placeholder="Nome do cliente"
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