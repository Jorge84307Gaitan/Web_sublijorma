import React from "react";
import {Link} from "react-router-dom";
import './CategoryCard.css';


function CategoryCard(category){
    return (
        <div className="category-card">  
            <Link to={category.link} className="category-link">
            <img src={category.image} alt={category.name} />
            <h3 className="category-name">{category.name}</h3>
            </Link>   
        </div>
    )

}

export default CategoryCard;