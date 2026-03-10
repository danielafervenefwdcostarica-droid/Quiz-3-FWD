import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

interface User {
    name: string;
    email: string;
    role: string;
}

function Perfil() {
    const navigate = useNavigate();
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        } else {
            navigate("/login");
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem("user");
        navigate("/login");
    };

    if (!user) return <div className="container"><p>Cargando perfil...</p></div>;

    return (
        <div className="container">
            <h2>Perfil de Usuario</h2>
            <div className="profile-info">
                <p><strong>Nombre:</strong> {user.name}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Rol:</strong> {user.role}</p>
            </div>
            <button
                onClick={handleLogout}
                style={{ marginTop: "20px", padding: "10px 20px", cursor: "pointer" }}
            >
                Cerrar Sesión
            </button>
        </div>
    );
}

export default Perfil;