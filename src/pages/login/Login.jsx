import { Link } from "react-router";
import "./Login.css"

const Login = () => {
    return (
        <div className="login__container">
            <h1>Pagina de login</h1>
            <Link to="/" className="Link">Regresar</Link>
        </div>

    )
}

export default Login