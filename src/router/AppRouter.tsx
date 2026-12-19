import { Route, Routes } from 'react-router';
import { AppLayout } from '../layout/AppLayout';
import { EmployeesList } from '../pages/EmployeesList';
import { Home } from '../pages/Home';

export const AppRouter = () => {
    return (
        <Routes>
            <Route element={<AppLayout />}>
                <Route index element={<Home />} />
                <Route path="/employees-list" element={<EmployeesList />} />
            </Route>
        </Routes>
    );
};
