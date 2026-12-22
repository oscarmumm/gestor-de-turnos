import { useState } from 'react';
import { employees } from '../db/employees';
import { NewEmployeeModal } from '../components/NewEmployeeModal';
import type { Employee } from '../types';
import { EditEmployeeModal } from '../components/EditEmployeeModal';

export const EmployeesList = () => {
    const [newEmployeeModalActive, setNewEmployeeModalActive] =
        useState<boolean>(false);
    const [editEmployeeMOdalActive, setEditEmployeeModalActive] =
        useState<boolean>(false);
    const [selectedEmployee, setSelectedEmployee] = useState<Employee>();

    const clickOnEmployee = (employee: Employee) => {
        setEditEmployeeModalActive(true);
        setSelectedEmployee(employee);
    };

    return (
        <div className="flex flex-col items-center w-full">
            <h2 className="font-semibold text-2xl my-3">Lista de Empleados</h2>
            <button
                className="p-3 bg-green-500 shadow-xl rounded-xl cursor-pointer"
                onClick={() => setNewEmployeeModalActive(true)}>
                Nuevo empleado
            </button>
            <table className="my-3 table-auto shadow-xl rounded-xl overflow-hidden">
                <thead className="bg-slate-400 border border-slate-400">
                    <tr>
                        <th className="p-3">Nombre</th>
                        <th className="p-3">Apellido</th>
                        <th className="p-3">Edad</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((employee) => (
                        <tr
                            key={employee.id}
                            className="hover:bg-slate-200 cursor-pointer"
                            onClick={() => clickOnEmployee(employee)}>
                            <td className="p-3 border-t border-slate-400">
                                {employee.name}
                            </td>
                            <td className="p-3 border-t border-slate-400">
                                {employee.lastName}
                            </td>
                            <td className="p-3 border-t border-slate-400">
                                {employee.age}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {newEmployeeModalActive && (
                <NewEmployeeModal
                    closeNewEmployeeModal={() =>
                        setNewEmployeeModalActive(false)
                    }
                />
            )}
            {editEmployeeMOdalActive && (
                <EditEmployeeModal
                    closeEditEmployeeModal={() =>
                        setEditEmployeeModalActive(false)
                    }
                    employee={selectedEmployee}
                />
            )}
        </div>
    );
};
