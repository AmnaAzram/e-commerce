import React, { use } from "react";
import ProductJson from "../api/products.json";
import { useState } from "react";
import clsx from "clsx";
import { CiSearch } from "react-icons/ci";
import { Link } from "react-router-dom";

const Home = ({ addCart }) => {
  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");
  const categories = new Set(ProductJson.map((item) => item.category));

  const products = ProductJson.filter((cur) => {
    const matchCategory = filter ? cur.category === filter : true;

    const matchSearch = search
      ? cur.title.toLowerCase().includes(search.toLowerCase()) ||
        cur.category.toLowerCase().includes(search.toLowerCase())
      : true;

    return matchCategory && matchSearch;
  });

  return (
    <>
      <section className="text-gray-600   body-font">
        <div className="container    px-5 py-10 mx-auto">
          <div className="grid grid-cols-1 items-center lg:grid-cols-3">
            <ul className=" lg:flex   items-center lg:col-span-2 gap-x-5">
              <li
                onClick={() => setFilter("")}
                className={clsx(
                  "border px-4 py-2   rounded-4xl cursor-pointer hover:bg-gray-800 hover:text-white mb-2 transition-all",
                  filter === "" && "bg-gray-800 text-white",
                )}
              >
                All
              </li>
              {[...categories].map((cur, i) => {
                return (
                  <li
                    onClick={() => setFilter(cur)}
                    key={i}
                    className={clsx(
                      "border px-4 py-2   rounded-4xl cursor-pointer hover:bg-gray-800 hover:text-white transition-all mb-2",
                      filter === cur && "bg-gray-800 text-white",
                    )}
                  >
                    {cur}
                  </li>
                );
              })}
            </ul>
            <div className="col-span-1 flex px-2 py-2    border items-center  rounded-full">
              <input
                onChange={(e) => setSearch(e.target.value)}
                type="text"
                placeholder="Search Product..."
                className="outline-none px-2  w-full"
              />
              <CiSearch className="text-2xl " />
            </div>
          </div>
          <div className="grid grid-cols-1 px-8 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-4 justify-center -m-4">
            {products.length > 0 ? (
              products.map((cur, i) => {
                return <Card key={i} data={cur} />;
              })
            ) : (
              <h1 className="text-3xl  font-bold text-center py-20 col-span-3">
                No Product Found
              </h1>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;

const Card = ({ data }) => {
  return (
    <>
      <div className=" border w-full   rounded-2xl   p-4 ">
        <a className="block relative  h-52 rounded overflow-hidden">
          <img
            alt="ecommerce"
            className="object-cover object-center w-full h-full block"
            src={data.image}
          />
        </a>
        <div className="mt-4">
          <h3 className="text-gray-500 text-md tracking-widest title-font mb-1">
            {data.category}
          </h3>
          <h2 className="text-gray-900  title-font text-xl  font-medium ">
            {data.title}
          </h2>
          <p className="mt-1 py-4">${data.price}</p>
          <Link
            to={`/product/${data.id}`}
            className="w-full block text-center py-2 px-4 text-white cursor-pointer rounded bg-black"
          >
            view
          </Link>
        </div>
      </div>
    </>
  );
};
