import { Link } from 'react-router';

export const Home = () => {
    return (
        <div className="flex flex-col">
            <h2>Home Page</h2>
            <Link
                to="/employees-list"
                className="p-3 bg-indigo-400 w-48 rounded-xl text-center font-semibold">
                Lista de empleados
            </Link>
        </div>
    );
};
