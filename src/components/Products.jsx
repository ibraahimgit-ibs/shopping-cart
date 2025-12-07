import Product from './Product';

const products = [
    {
        id: 1,
        name: "Full Pizza",
        urlImage:
            "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=781&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        price: 0.01,
    },
    {
        id: 2,
        name: "Chicken Bagger",
        urlImage:
            "https://images.unsplash.com/photo-1508736793122-f516e3ba5569?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        price: 0.01,
    },
    {
        id: 3,
        name: "Table Invitation",
        urlImage:
            "https://plus.unsplash.com/premium_photo-1673108852141-e8c3c22a4a22?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        price: 0.01,
    },
    {
        id: 4,
        name: "Fresh Breakfast",
        urlImage:
            "https://plus.unsplash.com/premium_photo-1672363353897-ae5a81a1ab57?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        price: 0.01,
    },
    {
        id: 5,
        name: "Soft Food",
        urlImage:
            "https://images.unsplash.com/photo-1700150618387-3f46b6d2cf8e?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        price: 0.01,
    },
    {
        id: 6,
        name: "Drink Food",
        urlImage:
            "https://plus.unsplash.com/premium_photo-1713996367636-55d433bc73bc?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        price: 0.01,
    },
];

const Products = () => {
    return (
        <div className="grid">
            {
                products.map((product) => (
                    <Product key={product.id} {...product} />
                ))
            }
        </div>
    );
};

export default Products; 