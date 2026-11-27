import { NavLink } from "react-router-dom";
import logoSublijorma from "../../../assets/logoSublijorma.png";

function StorefrontLayout({ children }) {

    return (

        <div className="storefront-layout">
            <header className="storefront-header">
                <div className="storefront-container">
                    <div className="storefront-brand">
                        <img src={logoSublijorma} alt="Logo Sublijorma" className="storefront-logo"></img>
                        <p className="eslogan"> Detalles que hacen momentos especiales</p>
                    </div>
                    <nav className="storefront-nav">
                        <ul className="storefront-nav-list">
                            <li><NavLink to="/">Inicio</NavLink></li>
                            <li><NavLink to="/products">Productos</NavLink></li>
                            <li><NavLink to="/about">Sobre nosotros</NavLink></li>
                            <li><NavLink to="/contact">Contacto</NavLink></li>
                        </ul>
                    </nav>
                </div>
            </header>

            <main className="storefront-main">
                {children}
            </main>

            <footer className="storefront-footer">
                <p>
                    © 2026 SubliJorma. Todos los derechos reservados.
                </p>
            </footer>
        </div>

    );

}

export default StorefrontLayout;