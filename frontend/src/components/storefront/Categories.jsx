import camisetaCard from '../../assets/images/camisetaCard.webp';
import mugCard from '../../assets/images/mugCard.webp';
import CategoryCard from "./CategoryCard";
import './Categories.css';

function Categories() {

    const categories = [
        { id: 1, name: 'Camisetas', image: camisetaCard, link: '/storefront/category/1' },
        { id: 2, name: 'Mugs', image: mugCard, link: '/storefront/category/2' },
        {id: 3, name: 'Posters', image: 'https://via.placeholder.com/150', link: '/storefront/category/3' },
        {id: 4, name: 'Stickers', image: 'https://via.placeholder.com/150', link: '/storefront/category/4' },
        {id: 5, name: 'Hoodies', image: 'https://via.placeholder.com/150', link: '/storefront/category/5' },
    ]


    return (
        <div className="categories-container">
            <div className="categories-header">
                <h2>Explora por categorías </h2>
            </div>
            <div className="categories-list">
                {
                    categories.map(category =>
                        <CategoryCard
                            key={category.id}
                            name={category.name}
                            image={category.image}
                            link={category.link}
                        />
                    )
                }
            </div>
        </div>

    )
}

export default Categories;