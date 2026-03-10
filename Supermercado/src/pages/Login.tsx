import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { userService } from "../services/userService";

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const users = await userService.getAllUsers();
            const user = users.find(
                (u: any) => u.email === email && u.password === password
            );

            if (user) {
                localStorage.setItem("user", JSON.stringify(user));
                alert("Ingreso con éxito");
                if (user.role === "admin") {
                    navigate("/dashboard");
                } else {
                    navigate("/perfil");
                }
            } else {
                alert("Credenciales incorrectas");
            }
        } catch (error) {
            console.error("Error connecting to server:", error);
            alert("No se pudo conectar con el servidor. Asegúrate de que el backend esté corriendo.");
        }
    };

    return (
        <div className="container">
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
                <input
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button type="submit">Ingresar</button>
            </form>
            <p style={{ marginTop: "15px" }}>
                ¿No tienes cuenta? <Link to="/register">Regístrate aquí</Link>
            </p>
        </div>
    );
}

export default Login;