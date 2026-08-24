import React, { useContext } from "react";
import { DataContext } from "../context/DataStore";

const ProductCard = ({ product, isInCart }) => {

    const {addProducts} = useContext(DataContext)
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      
      {/* Product Image */}
      <div className="h-64 w-full overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain transition duration-300 hover:scale-105"
        />
      </div>

      {/* Product Details */}
      <div className="p-5">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-lg line-clamp-1 font-semibold text-gray-900">
            {product.title}
          </h2>

          <span className="rounded-full line-clamp-1 bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
            {product.category}
          </span>
        </div>

        <p className="mb-4 line-clamp-2 text-sm text-gray-500">
          {product.description}
        </p>

        <div className="flex items-center gap-16">
          <span className="text-xl font-bold text-gray-900">
            ${product.price}
          </span>

         {
            isInCart?<div className="count w-full flex justify-between">
            <button type="button">-</button>
            <h1>1</h1>
            <button type="button">+</button>
          </div>:
          <button className="rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800" onClick={() => {addProducts(product)}}>
            Add to Cart
          </button>
         }
        </div>
      </div>
    </div>
  );
};

export default ProductCard;