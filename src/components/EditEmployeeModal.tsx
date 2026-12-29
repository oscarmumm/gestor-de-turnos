import { useState } from 'react';
import { MdClose } from 'react-icons/md';
import type { Employee } from '../types';

type EditEmployeeModalProps = {
    closeEditEmployeeModal: () => void;
    employee?: Employee;
    editEmployeeData: (employee: Employee) => void;
};

const emptyEmployeeData = {
    id: '',
    name: '',
    lastName: '',
    age: 0,
};

export const EditEmployeeModal = ({
    closeEditEmployeeModal,
    employee,
    editEmployeeData
}: EditEmployeeModalProps) => {
    const clickOnCloseBtn = () => {
        closeEditEmployeeModal();
    };

    const [editedEmployee, setEditedEmployee] = useState<Employee>(
        employee ?? emptyEmployeeData,
    );

    const saveEmployeeData = (
        e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
    ) => {
        e.preventDefault();
        editEmployeeData(editedEmployee)
    };

    return (
        <div className="modal-bg">
            <div className=" bg-slate-200 p-3 rounded-xl shadow-xl">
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
                        className="p-3 bg-white shadow-lg outline-none rounded-xl"
                        type="text"
                        value={editedEmployee.name}
                        name="name"
                        onChange={(e) => {
                            setEditedEmployee({
                                ...editedEmployee,
                                [e.target.name]: e.target.value,
                            });
                        }}
                    />
                    <label className="p-3 font-semibold">Apellido</label>
                    <input
                        className="p-3 bg-white shadow-lg outline-none rounded-xl"
                        type="text"
                        value={editedEmployee.lastName}
                        name="lastName"
                        onChange={(e) => {
                            setEditedEmployee({
                                ...editedEmployee,
                                [e.target.name]: e.target.value,
                            });
                        }}
                    />
                    <label className="p-3 font-semibold">Edad</label>
                    <input
                        className="p-3 bg-white shadow-lg outline-none rounded-xl"
                        type="number"
                        value={editedEmployee.age}
                        name="age"
                        onChange={(e) => {
                            setEditedEmployee({
                                ...editedEmployee,
                                [e.target.name]: e.target.value,
                            });
                        }}
                    />
                    <div className="mt-12 flex items-center justify-end gap-3 text-white">
                        <button
                            className="cursor-pointer p-3 w-32 rounded-xl shadow-xl bg-indigo-500"
                            onClick={clickOnCloseBtn}>
                            Cancelar
                        </button>
                        <button
                            className="cursor-pointer p-3 w-32 rounded-xl shadow-xl bg-indigo-500"
                            onClick={(e) => saveEmployeeData(e)}>
                            Guardar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
