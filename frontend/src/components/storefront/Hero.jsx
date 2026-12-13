import camiseta from '../../assets/images/camiseta.webp';
import llavero from '../../assets/images/llavero.webp';
import mugs from '../../assets/images/mugs.webp';
import './Hero.css';

function Hero() {
    return (
        <section className="hero">
            <div className="hero-content">

                <h1>Personaliza tus momentos con Sublijorma</h1>

                <p>
                    Desde un detalle especial hasta la imagen de tu marca. Estampados de alta calidad en mugs, gorras, camisetas y más, sin mínimo de compra.
                </p>

                <button className="boton-explorar">Explorar productos</button>
            </div>

            <div className="hero-images">
                 <img src={camiseta} alt="Camiseta" className="camiseta-image"></img>
                <img src={llavero} alt="Llavero" className="llavero-image"></img>
                <img src={mugs} alt="Mugs" className="mugs-image"></img>
            </div>
        </section>
    );
}
export default Hero;