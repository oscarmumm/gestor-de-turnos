import { useState } from 'react';
import { employees } from '../db/employees';
import { NewEmployeeModal } from '../components/Modals/NewEmployeeModal';
import type { Employee } from '../types';
import { EditEmployeeModal } from '../components/Modals/EditEmployeeModal';
import { AnimatePresence } from 'motion/react';

export const EmployeesList = () => {
    const [employeesList, setEmployeesList] = useState<Employee[]>(employees);

    const [newEmployeeModalActive, setNewEmployeeModalActive] =
        useState<boolean>(false);
    const [editEmployeeMOdalActive, setEditEmployeeModalActive] =
        useState<boolean>(false);
    const [selectedEmployee, setSelectedEmployee] = useState<Employee>();

    const clickOnEmployee = (employee: Employee) => {
        setEditEmployeeModalActive(true);
        setSelectedEmployee(employee);
    };

    const addNewEmployee = (employee: Employee) => {
        const newEmployee: Employee = {
            ...employee,
            id: Date.now().toString(),
        };
        setEmployeesList((currentEmployees) => [
            ...currentEmployees,
            newEmployee,
        ]);
        setNewEmployeeModalActive(false);
    };

    const editEmployeeData = (updatedEmployee: Employee) => {
        setEmployeesList((currentEmployees) =>
            currentEmployees.map((employee) =>
                employee.id === updatedEmployee.id ? updatedEmployee : employee,
            ),
        );
        setEditEmployeeModalActive(false);
    };

    const deleteEmployee = (id: string) => {
        setEmployeesList((currentEmployees) =>
            currentEmployees.filter((employee) => employee.id !== id),
        );
        setEditEmployeeModalActive(false);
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
                    {employeesList.map((employee) => (
                        <tr
                            key={employee.id}
                            className="hover:bg-slate-300 cursor-pointer"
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
            <AnimatePresence>
                {newEmployeeModalActive && (
                    <NewEmployeeModal
                        closeNewEmployeeModal={() =>
                            setNewEmployeeModalActive(false)
                        }
                        addNewEmployee={addNewEmployee}
                    />
                )}
                {editEmployeeMOdalActive && (
                    <EditEmployeeModal
                        closeEditEmployeeModal={() =>
                            setEditEmployeeModalActive(false)
                        }
                        employee={selectedEmployee}
                        editEmployeeData={editEmployeeData}
                        deleteEmployee={deleteEmployee}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};
