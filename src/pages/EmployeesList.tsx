import { useState } from 'react';
import { employees } from '../db/employees';
import { NewEmployeeModal } from '../components/NewEmployeeModal';

export const EmployeesList = () => {
    const [newEmployeeModalActive, setNewEmployeeModalActive] =
        useState<boolean>(false);

    return (
        <div>
            <h2 className="font-semibold">Lista de Empleados</h2>
            <button
                className="p-3 bg-green-500 shadow-xl rounded-xl cursor-pointer"
                onClick={() => setNewEmployeeModalActive(true)}>
                Nuevo empleado
            </button>
            <table className="table-auto">
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Apellido</th>
                        <th>Edad</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((employee) => (
                        <tr key={employee.id}>
                            <td>{employee.name}</td>
                            <td>{employee.lastName}</td>
                            <td>{employee.age}</td>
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
        </div>
    );
};
