import { employees } from '../db/employees';

export const EmployeesList = () => {
    return (
        <div>
            <h2 className='font-semibold'>Lista de Empleados</h2>
            <button>Nuevo empleado</button>
            <table className='table-auto'>
                <thead>
                    <th>Nombre</th>
                    <th>Apellido</th>
                    <th>Edad</th>
                </thead>
                <tbody>
                    {employees.map((employee) => (
                        <tr>
                            <td>{employee.name}</td>
                            <td>{employee.lastName}</td>
                            <td>{employee.age}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
