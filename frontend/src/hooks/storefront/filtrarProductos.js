function filtrarProductos(products, category){
    if (!category || category === "Todos"){
        return products;

    }
    return products.filter(products => products.category === category);
}

export default filtrarProductos;