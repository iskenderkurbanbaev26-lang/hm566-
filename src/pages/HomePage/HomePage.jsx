import CategoryComponent from "../../components/CategoryComponent/CategoryComponent";
import { useCategoryStore } from "../../store/store";

const HomePage = () => {
    const categories = useCategoryStore(s => s.categories);
    return (
        <main>
            {
                categories.map(item =>{
                    return <CategoryComponent key={item} limit={4} category={item} />
                })
            }
        </main>
    );
}

export default HomePage;
