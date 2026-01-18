import React from "react";
import ProductJson from "../api/products.json";
import { useParams } from "react-router-dom";

const SingleViewPage = ({ addCart }) => {
  const { id } = useParams(); // get id from params
  const product = ProductJson.find((cur, i) => cur.id == id);
  if (!product) {
    return (
      <h1 className="text-3xl font-bold text-center py-20">
        Product Not Found
      </h1>
    );
  }

  return (
    <>
      <section className="text-gray-600 body-font overflow-hidden">
        <div className="container px-5 py-24 mx-auto">
          <div className="lg:w-4/5 mx-auto flex justify-center gap-16 items-center  flex-wrap">
            <div className="lg:w-1/4 w-full">
              <img alt="ecommerce" className=" rounded" src={product.image} />
            </div>
            <div className="lg:w-1/2 w-full lg:pl-10 lg:py-6 mt-6 lg:mt-0">
              <h2 className=" title-font text-gray-500 tracking-widest text-lg">
                BRAND NAME
              </h2>
              <h1 className="text-gray-900 text-3xl title-font font-medium my-4">
                {product.title}
              </h1>

              <p className="leading-relaxed my-4 text-lg">{product.description}</p>

              <div className="flex">
                <span className="title-font font-medium text-2xl text-gray-900">
                  ${product.price}
                </span>
                <button
                  onClick={() =>
                    addCart({
                      title: product.title,
                      price: product.price,
                      id: product.id,
                      qty: 1,
                      image: product.image,
                    })
                  }
                  className="flex ml-auto cursor-pointer text-white bg-indigo-600 hover:bg-indigo-800 border-0 py-2 px-6 focus:outline-none  rounded"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SingleViewPage;
