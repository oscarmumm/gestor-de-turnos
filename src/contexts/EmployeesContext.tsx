import { createContext, useState } from 'react';
import type { ReactNode, Dispatch, SetStateAction } from 'react';
import type { Employee } from '../types';
import { employees } from '../db/employees';

type EmployeesContextType = {
    employeesList: Employee[];
    setEmployeesList: Dispatch<SetStateAction<Employee[]>>;
};

export const EmployeesContext = createContext<EmployeesContextType | undefined>(
    undefined,
);

export const EmployeesProvider = ({ children }: { children: ReactNode }) => {
    const [employeesList, setEmployeesList] = useState<Employee[]>(employees);
    return (
        <EmployeesContext.Provider value={{ employeesList, setEmployeesList }}>
            {children}
        </EmployeesContext.Provider>
    );
};
