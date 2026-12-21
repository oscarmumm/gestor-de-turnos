import { useState } from 'react';
import { Header } from '../components/Header';
import { Outlet } from 'react-router';
import { SideMenu } from '../components/SideMenu';

export const AppLayout = () => {
    const [sideMenuOpen, setSideMenuOpen] = useState<boolean>(false);

    return (
        <main className="min-h-screen flex flex-col">
            <Header toggleSideMenu={() => setSideMenuOpen(!sideMenuOpen)} />
            <div className="flex flex-1">
                {sideMenuOpen && <SideMenu />}
                <Outlet />
            </div>
        </main>
    );
};
