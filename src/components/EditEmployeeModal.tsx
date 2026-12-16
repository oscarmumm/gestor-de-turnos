export const EditEmployeeModal = () => {
    return (
        <div>
            <form>
                <label>Nombre</label>
                <input type="text" />
                <label>Apellido</label>
                <input type="text" />
                <label>Edad</label>
                <input type="number" />
                <button>Guardar</button>
                <button>Cancelar</button>
            </form>
        </div>
    );
};
