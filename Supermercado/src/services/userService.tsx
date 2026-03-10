const BASE_URL = "http://localhost:3000";

// GET USUARIOS 
async function getUsuarios() {
    try {
        const respuestaServidor = await fetch(`${BASE_URL}/users`);
        if (!respuestaServidor.ok) throw new Error("Error al obtener los usuarios");
        const datosUsuarios = await respuestaServidor.json();
        return datosUsuarios;
    } catch (error) {
        console.error("Error al obtener los usuarios:", error);
        throw error;
    }
}

// POST USUARIOS 
async function postUsuarios(usuario: any) {
    try {
        const respuesta = await fetch(`${BASE_URL}/users`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(usuario)
        });
        if (!respuesta.ok) throw new Error("Error al registrar el usuario");
        const datosUsuarios = await respuesta.json();
        return datosUsuarios;
    } catch (error) {
        console.error("Error al registrar el usuario:", error);
        throw error;
    }
}

// PUT USUARIOS
async function putUsuarios(usuario: any, id: string) {
    try {
        const respuesta = await fetch(`${BASE_URL}/users/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(usuario)
        });
        if (!respuesta.ok) throw new Error("Error al actualizar el registro");
        const datosUsuarios = await respuesta.json();
        return datosUsuarios;
    } catch (error) {
        console.error("Error al actualizar los cambios:", error);
        throw error;
    }
}

// DELETE
async function deleteUsuarios(id: string) {
    try {
        const respuesta = await fetch(`${BASE_URL}/users/${id}`, {
            method: "DELETE",
        });
        if (!respuesta.ok) throw new Error("Error al eliminar el registro");
        const datosUsuarios = await respuesta.json();
        return datosUsuarios;
    } catch (error) {
        console.error("Error al eliminar el registro:", error);
        throw error;
    }
}


export const userService = {
    getAllUsers: getUsuarios,
    registerUser: postUsuarios,
    updateUser: putUsuarios,
    deleteUser: deleteUsuarios
};


export { getUsuarios, postUsuarios, putUsuarios, deleteUsuarios };
