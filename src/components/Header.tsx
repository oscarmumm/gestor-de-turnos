import { MdMenu } from 'react-icons/md';

type HeaderProps = {
    toggleSideMenu: () => void;
}

export const Header = ({toggleSideMenu} : HeaderProps) => {

    const clickOnMenuBtn = () => {
        toggleSideMenu()
    }

    return (
        <header className="p-3 bg-indigo-400 flex items-center">
            <button className='p-3 cursor-pointer' onClick={clickOnMenuBtn}>
                <MdMenu className='text-3xl' />
            </button>
            <h1 className="font-bold text-3xl">Gestor de Turnos</h1>
        </header>
    );
};
