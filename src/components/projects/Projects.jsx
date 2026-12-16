import "./Projects.css"
// Importa tus imágenes desde assets (cambia los nombres por los que tengas)
import project1 from "../../assets/web4.png"
import project2 from "../../assets/web5.png"
import project3 from "../../assets/web6.png"

const Projects = () => {
    const projects = [
        {
            id: 1,
            title: "RepuesMap",
            image: project1,
            link: "https://repuesmap.netlify.app/"
        },
        {
            id: 2,
            title: "Heladería EPN",
            image: project2,
            link: "https://github.com/Marcodl20/Taller_DI_React_Heladeria"
        },
        {
            id: 3,
            title: "Proyecto 3",
            image: project3,
            link: "https://github.com/Marcodl20"
        }
    ]

    return (
        <section className="projects" id="proyectos">
            <h2 className="projects__title">Proyectos</h2>

            <div className="projects__grid">
                {projects.map((item) => (
                    <article className="projects__card" key={item.id}>
                        <img
                            src={item.image}
                            alt={item.title}
                            className="projects__img"
                        />
                        <div className="projects__body">
                            <h3 className="projects__card-title">{item.title}</h3>
                            <a
                                href={item.link}
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn__light"
                            >
                                Ver proyecto
                            </a>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default Projects