import { useState } from 'react';
import { MdClose } from 'react-icons/md';
import type { Employee } from '../../types';
import { motion } from 'motion/react';
import { modalBgVariants, modalWindowVariants } from '../../animations';

type NewModalEmployeeProps = {
    closeNewEmployeeModal: () => void;
    addNewEmployee: (employee: Employee) => void;
};

const emptyEmployeeData = {
    id: '',
    name: '',
    lastName: '',
    age: 0,
};

export const NewEmployeeModal = ({
    closeNewEmployeeModal,
    addNewEmployee,
}: NewModalEmployeeProps) => {
    const clickOnCloseBtn = () => {
        closeNewEmployeeModal();
    };

    const [newEmployeeData, setNewEmployeeData] =
        useState<Employee>(emptyEmployeeData);

    const saveEmployeeData = (
        e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
    ) => {
        e.preventDefault();
        addNewEmployee(newEmployeeData);
    };

    return (
        <motion.div
            className="modal-bg"
            variants={modalBgVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ type: 'tween' }}>
            <motion.div
                className=" bg-slate-200 p-3 rounded-xl shadow-xl"
                variants={modalWindowVariants}
                initial="hidden"
                animate="visible"
                exit="hidden">
                <div className="flex justify-between items-center min-w-lg text-xl mb-5">
                    <h3>Agregar nuevo empleado:</h3>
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
                        name="name"
                        value={newEmployeeData.name}
                        onChange={(e) =>
                            setNewEmployeeData({
                                ...newEmployeeData,
                                [e.target.name]: e.target.value,
                            })
                        }
                    />
                    <label className="p-3 font-semibold">Apellido</label>
                    <input
                        className="p-3 bg-white shadow-lg outline-none rounded-xl"
                        type="text"
                        name="lastName"
                        value={newEmployeeData.lastName}
                        onChange={(e) =>
                            setNewEmployeeData({
                                ...newEmployeeData,
                                [e.target.name]: e.target.value,
                            })
                        }
                    />
                    <label className="p-3 font-semibold">Edad</label>
                    <input
                        className="p-3 bg-white shadow-lg outline-none rounded-xl"
                        type="number"
                        name="age"
                        value={newEmployeeData.age}
                        onChange={(e) =>
                            setNewEmployeeData({
                                ...newEmployeeData,
                                [e.target.name]: e.target.valueAsNumber,
                            })
                        }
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
            </motion.div>
        </motion.div>
    );
};
