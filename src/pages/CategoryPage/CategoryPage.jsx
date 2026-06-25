import CategoryComponent from "../../components/CategoryComponent/CategoryComponent";
import { useParams } from "react-router-dom";


const CategoryPage = () => {
    const {category} = useParams();
    return (
        <main>
           <CategoryComponent category={category} />
        </main>
    );
}

export default CategoryPage;
