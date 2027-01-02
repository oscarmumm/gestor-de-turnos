import { MdClose } from 'react-icons/md';
import { modalBgVariants, modalWindowVariants } from '../../animations';
import { motion } from 'motion/react';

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
        <motion.div
            className="modal-bg"
            variants={modalBgVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ type: 'tween' }}>
            <motion.div
                className="bg-slate-200 p-3 rounded-xl shadow-xl flex flex-col"
                variants={modalWindowVariants}
                initial="hidden"
                animate="visible"
                exit="hidden">
                <button
                    className="cursor-pointer p-3 text-2xl place-self-end"
                    onClick={cancelAction}>
                    <MdClose />
                </button>
                <p className="font-semibold p-10">{message}</p>
                <div className="flex p-5 items-center justify-end gap-3 text-white">
                    <button
                        className="cursor-pointer p-3 w-32 rounded-xl shadow-xl bg-indigo-500"
                        onClick={cancelAction}>
                        No, volver
                    </button>
                    <button
                        className="cursor-pointer p-3 w-32 rounded-xl shadow-xl bg-red-500"
                        onClick={confirmAction}>
                        Si, eliminar
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
};
