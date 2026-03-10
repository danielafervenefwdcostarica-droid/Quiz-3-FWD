import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { userService } from "../services/userService";

function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        role: "cliente"
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const data = await userService.registerUser(form);
            if (data) {
                alert("Registro con éxito");
                setForm({
                    name: "",
                    email: "",
                    password: "",
                    role: "cliente"
                });
                navigate("/login");
            }
        } catch (error) {
            console.error("Error connecting to server:", error);
            alert("No se pudo conectar con el servidor. Asegúrate de que el backend esté corriendo.");
        }
    };

    return (
        <div className="container">
            <h2>Registro</h2>
            <form onSubmit={handleSubmit}>
                <input
                    name="name"
                    placeholder="Nombre"
                    value={form.name}
                    onChange={handleChange}
                    required
                />
                <input
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />
                <input
                    name="password"
                    type="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    required
                />

                <select name="role" value={form.role} onChange={handleChange}>
                    <option value="cliente">Cliente</option>
                    <option value="admin">Admin</option>
                </select>

                <button type="submit">Registrarse</button>
            </form>
            <p style={{ marginTop: "15px" }}>
                ¿Ya tienes cuenta? <Link to="/login">Inicia sesión aquí</Link>
            </p>
        </div>
    );
}

export default Register;