import { Header } from '../components/Header';
import { Outlet } from 'react-router';

export const AppLayout = () => {
    return (
        <main>
            <Header />
            <div>
                <Outlet />
            </div>
        </main>
    );
};
