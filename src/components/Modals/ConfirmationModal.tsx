import { MdClose } from 'react-icons/md';

export const ConfirmationModal = () => {
    return (
        <div className="modal-bg">
            <div className="bg-slate-200 p-3 roundedf-xl shadow-xl">
                <button>
                    <MdClose />
                </button>
                <p>
                    ¿Está seguro que desea eliminar el empleado? Esta acción es
                    irreversible
                </p>
                <button>Si, eliminar</button>
                <button>No, volver</button>
            </div>
        </div>
    );
};
