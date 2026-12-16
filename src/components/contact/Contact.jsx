import "./Contact.css"

const Contact = () => {
    return (
        <section className="contact" id="contacto">
            <div className="contact__container">
                <h2 className="contact__title">Contacto</h2>
                <p className="contact__subtitle">
                    ¿Tienes algún proyecto o consulta? Envíame un mensaje.
                </p>

                <form className="contact__form">
                    <div className="contact__group">
                        <input
                            type="text"
                            className="contact__input"
                            placeholder="Tu nombre"
                            required
                        />
                        <input
                            type="email"
                            className="contact__input"
                            placeholder="Tu correo electrónico"
                            required
                        />
                    </div>
                    <textarea
                        className="contact__textarea"
                        rows="5"
                        placeholder="Escribe tu mensaje aquí..."
                        required
                    ></textarea>
                    <button type="submit" className="btn btn__light contact__btn">
                        Enviar mensaje
                    </button>
                </form>
            </div>
        </section>
    )
}

export default Contact