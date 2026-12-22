import { useState } from 'react';
import { MdClose } from 'react-icons/md';
import type { Employee } from '../types';

type EditEmployeeModalProps = {
    closeEditEmployeeModal: () => void;
    employee?: Employee;
};

export const EditEmployeeModal = ({
    closeEditEmployeeModal,
    employee,
}: EditEmployeeModalProps) => {
    const clickOnCloseBtn = () => {
        closeEditEmployeeModal();
    };

    const [editedEmployee, setEditedEmployee] = useState<Employee | undefined>(
        employee,
    );

    return (
        <div className="modal-bg">
            <div className=" bg-white p-3 rounded-xl shadow-xl">
                <div className="flex justify-between items-center min-w-lg text-xl mb-5">
                    <h3>Editar datos del empleado:</h3>
                    <button
                        className="cursor-pointer p-3 text-2xl"
                        onClick={clickOnCloseBtn}>
                        <MdClose />
                    </button>
                </div>
                <form className="flex flex-col">
                    <label className="p-3 font-semibold">Nombre</label>
                    <input
                        className="p-3 bg-slate-200 outline-none rounded-xl"
                        type="text"
                    />
                    <label className="p-3 font-semibold">Apellido</label>
                    <input
                        className="p-3 bg-slate-200 outline-none rounded-xl"
                        type="text"
                    />
                    <label className="p-3 font-semibold">Edad</label>
                    <input
                        className="p-3 bg-slate-200 outline-none rounded-xl"
                        type="number"
                    />
                    <div className="mt-12 flex items-center justify-end gap-3">
                        <button
                            className="cursor-pointer p-3 w-32 rounded-xl shadow-xl bg-indigo-500"
                            onClick={clickOnCloseBtn}>
                            Cancelar
                        </button>
                        <button className="cursor-pointer p-3 w-32 rounded-xl shadow-xl bg-indigo-500">
                            Guardar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
