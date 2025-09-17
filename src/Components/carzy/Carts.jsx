import React from "react";
import CardData from "./CardData";

function Carts() {
  return (
    <div>
      <div className="bg-white p-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold">Trending Products</h2>
          <p className="text-gray-500">
            There are many variations of passages of Lorem Ipsum available but
            the majority have suffered alteration in some form.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto ">
          {CardData.map((Cart) => (
            <div key={Cart.id} className="bg-white">
              <img src={Cart.image} alt={Cart.name} className="" />
              <div className="p-5">
                <p className="text-lg font-semibold">{Cart.name}</p>
                <p className="text-gray-600 text-sm">{Cart.price}</p>
                <p className="text-gray-500 text-sm mt-1">{Cart.reviews}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Carts;
