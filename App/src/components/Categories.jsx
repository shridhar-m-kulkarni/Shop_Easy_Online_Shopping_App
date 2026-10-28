import Cards from "./Cards";
import { Link } from "react-router-dom";

const Categories = () => {
  const categories = [
    {
      imgsrc: "/clothshopping.avif",
      name: "Fashion & Clothing",
    },
    {
      imgsrc: "/ElectronicGadget.png",
      name: "Electronics & Gadgets",
    },
    {
      imgsrc: "/Grocery.jpg",
      name: "Grocery & Vegetables",
    },
  ];

  return (
    <section
      id="categories"
      className="w-full bg-gray-100 px-5 py-10 sm:px-8 md:px-12"
    >
      <h2 className="mb-8 text-center text-2xl font-bold sm:text-3xl">
        Shop by Category
      </h2>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <Link to="/signIn" key={category.name}>
            <Cards
              imgsrc={category.imgsrc}
              name={category.name}
            />
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Categories;