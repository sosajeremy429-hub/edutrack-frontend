import { Link } from 'react-router-dom';

export default function Navbar() {
    return (
        <nav>

        <Link to="/dashboard">Ir al Dashboard</Link>
        {" | "}
        <Link to="planificador">Ir al planificador</Link>

        </nav>
    );
}