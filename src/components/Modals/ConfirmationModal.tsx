import { MdClose } from 'react-icons/md';

type ConfirmationModalProps = {
    message: string;
    confirmAction: () => void;
    cancelAction: () => void;
};

export const ConfirmationModal = ({
    message,
    confirmAction,
    cancelAction,
}: ConfirmationModalProps) => {
    return (
        <div className="modal-bg">
            <div className="bg-slate-200 p-3 roundedf-xl shadow-xl">
                <button>
                    <MdClose />
                </button>
                <p>{message}</p>
                <button onClick={confirmAction}>Si, eliminar</button>
                <button onClick={cancelAction}>No, volver</button>
            </div>
        </div>
    );
};
