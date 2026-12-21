import { Link } from 'react-router';

export const SideMenu = () => {
    return (
        <nav className='p-3 bg-indigo-300'>
            <Link to="/employees-list">Lista de empleados</Link>
        </nav>
    );
};
