import "./About.css"
import girl from "../../assets/girl.svg"


const About = () => {
    return (
        <section className="about" id="about">
            <div className="about__content">
                <h2 className="about__title">Sobre mi</h2>
                <p className="about__paragraph">Soy desarrollador</p>
                <p className="about__paragraph">wuwa player desde la beta</p>

                <a href="#" className="btn btn__light">Ver mi Github</a>
            </div>
            <figure className="about__figure">
                <img src={girl} alt="develop" className="about__picture"/>
            </figure>
        </section>
    )
}

export default About