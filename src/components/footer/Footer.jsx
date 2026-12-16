
import mail from '../../assets/mail.svg';
import "./Footer.css";

const Footer = () => {
    return (
        <footer className="container" id="contact">
            <div className="footer">
                <h2 className="footer__title">
                    <p>CONTACTAME</p>
                </h2>

                <div className="footer__icons">
                    <a href="#" className="fa-brands fa-facebook"></a>
                    <a href="#" className="fa-brands fa-x-twitter"></a>
                    <a href="#" className="fa-brands fa-github"></a>
                    <a href="#" className="fa-brands fa-whatsapp"></a>
                </div>

                <p className="footer__copy">
                    Derechos reservados &copy;
                </p>
            </div>

            <figure className="footer__img">
                <img src={mail} className="footer__picture" alt="contactme" />
            </figure>
        </footer>
    );
};

export default Footer;