function ProductCard(props){
    return (
        <article className="product-card">
            <div className= "product-image">
                <img src={props.image} alt={props.name} />
            </div>

            <div className= "product-info">
                <h2 className="nombre-producto">{props.name}</h2>
                <p className= "precio-producto">Precio: ${props.price.toLocaleString('es-CO')}</p>
                <p className="descripcion-producto">Descripcion: {props.description}</p>
                <p className="categoria-producto"> <span className="categoria-label">Categoria:</span> {props.category}</p>
            </div>

        </article>
    );
}

export default ProductCard;


