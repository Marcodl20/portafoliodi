import { Link } from "react-router"
import "./Register.css"

const Register = () => {
    return (
        <div className="register__container">
            <h1>Pagina de registro</h1>
            <Link to="/" className="Link">Regresar</Link>
        </div>
    )
}

export default Register