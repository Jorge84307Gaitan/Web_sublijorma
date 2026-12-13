import StorefrontLayout from "../../../components/shared/layouts/StorefrontLayout";
import Hero from "../../../components/storefront/Hero";
import Categories from "../../../components/storefront/Categories";

function Home() {

    return (
        <StorefrontLayout>
                <Hero />
                <Categories />
                
        </StorefrontLayout>
    );
}

export default Home;