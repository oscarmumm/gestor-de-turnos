import { MdClose } from 'react-icons/md';

type NewModalEmployeeProps = {
    closeNewEmployeeModal: () => void;
};

export const NewEmployeeModal = ({
    closeNewEmployeeModal,
}: NewModalEmployeeProps) => {
    const clickOnCloseBtn = () => {
        closeNewEmployeeModal();
    };

    return (
        <div className="modal-bg">
            <div className=" bg-white p-3 rounded-xl shadow-xl">
                <div className="flex justify-between items-center min-w-lg text-xl mb-5">
                    <h3>Agregar nuevo empleado:</h3>
                    <button
                        className="cursor-pointer p-3 text-2xl"
                        onClick={clickOnCloseBtn}>
                        <MdClose />
                    </button>
                </div>
                <form className="flex flex-col">
                    <label>Nombre</label>
                    <input type="text" />
                    <label>Apellido</label>
                    <input type="text" />
                    <label>Edad</label>
                    <input type="number" />
                    <div className="flex items-center justify-end gap-3">
                        <button
                            className="cursor-pointer p-3 w-32 rounded-xl shadow-xl bg-indigo-500"
                            onClick={clickOnCloseBtn}>
                            Cancelar
                        </button>
                        <button className="cursor-pointer p-3 w-32 rounded-xl shadow-xl bg-indigo-500">
                            Guardar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
