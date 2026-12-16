import { useEffect } from "react";
import Typed from "typed.js";

import "./Main.css"

const Main = () => {
    useEffect(() => {
        const typed = new Typed("#typed", {
            strings: [
                "Bienvenido a mi portafolio",
                
            ],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 1500,
            loop: false,
            showCursor: false
        });
        return () => typed.destroy();
    }, []);

    return (
        <main className="principal">
            <h1 className="principal__title"> <span id="typed"></span></h1>
            <p className="principal__description">
                Soy un apasionad@ por la tecnologia y el desarrollo de software
            </p>
            <a href="#" className="btn btn__light">Hoja de vida</a>
        </main>
    )
}

export default Main