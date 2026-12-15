import { useEffect, useState } from "react";

const Products = () => {
  const [products, setProducts] = useState([]);

  const loadProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setProducts(data.products || []);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 pb-6 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Featured Products
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Showing {products.length} curated items available right now
            </p>
          </div>
          <span className="mt-3 sm:mt-0 inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
            {products.length} Items in Stock
          </span>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
          {products.map((item, index) => (
            <div
              key={item.id ?? index}
              className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* Image Container with Badges */}
              <div className="relative h-52 w-full bg-slate-100 overflow-hidden">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-300"
                />

                {/* Category Pill */}
                {item.category && (
                  <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-slate-700 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-xs">
                    {item.category}
                  </span>
                )}

                {/* Discount Tag */}
                {item.discountPercentage > 0 && (
                  <span className="absolute top-3 right-3 bg-rose-500 text-white text-xs font-bold px-2 py-0.5 rounded-md shadow-xs">
                    -{Math.round(item.discountPercentage)}%
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className="p-5 flex flex-col flex-1">
                {/* Brand & Rating Row */}
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                  <span className="font-medium uppercase tracking-wide truncate max-w-[60%]">
                    {item.brand || "Essential"}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">
                    ★ {item.rating}
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-base font-bold text-slate-900 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                  {item.title}
                </h2>

                {/* Description */}
                <p className="text-sm text-slate-500 mt-1.5 line-clamp-2 flex-1 leading-relaxed">
                  {item.description}
                </p>

                {/* Price & Action Footer */}
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xs text-slate-400 block">Price</span>
                    <span className="text-xl font-extrabold text-slate-900">
                      ${item.price}
                    </span>
                  </div>

                  <button className="flex-1 bg-slate-900 hover:bg-indigo-600 active:scale-95 text-white text-sm font-semibold py-2.5 px-4 rounded-xl transition-all duration-200 cursor-pointer shadow-xs">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;