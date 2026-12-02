import { Star, ShoppingCart, Heart } from "lucide-react";

const ProductCard = ({ product , setCartItems }) => {
  const safeProduct = product || {};
  const rating = safeProduct.rating || { rate: 0, count: 0 };

  return (
    <div className="group relative bg-linear-to-br from-white to-gray-50 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200">
      <span className="absolute left-4 top-4 z-10 rounded-full bg-black/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
        {safeProduct.category || "General"}
      </span>

      {/* Wishlist */}
      <button className="absolute top-4 right-4 z-10 h-10 w-10 rounded-full bg-white/90 shadow-md flex items-center justify-center hover:bg-red-50">
        <Heart
          size={18}
          className="text-gray-500 hover:text-red-500 transition"
        />
      </button>

      {/* Image */}
      <div className="bg-gray-100 h-72 flex items-center justify-center overflow-hidden p-6">
        <img
          src={safeProduct.image}
          alt={safeProduct.title || "Product image"}
          className="h-full object-contain group-hover:scale-110 transition duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-5">

        {/* Title */}
        <h2 className="mt-4 text-lg font-bold text-gray-800 line-clamp-2 h-14">
          {safeProduct.title || "Untitled Product"}
        </h2>

        {/* Description */}
        <p className="mt-2 text-sm text-gray-500 line-clamp-2">
          {safeProduct.description || "No description available."}
        </p>

        {/* Rating */}
        <div className="flex items-center justify-between mt-4">

          <div className="flex items-center gap-1">

            <Star
              size={18}
              fill="#FACC15"
              className="text-yellow-400"
            />

            <span className="font-semibold">
              {rating.rate}
            </span>

            <span className="text-gray-500 text-sm">
              ({rating.count})
            </span>

          </div>

          <span className="text-xs text-green-600 font-semibold">
            ⭐ Rated
          </span>

        </div>

        {/* Price */}
        <div className="flex items-center justify-between mt-6">

          <div>
            <p className="text-3xl font-bold text-gray-900">
              ${safeProduct.price}
            </p>

            <p className="text-sm text-gray-400 line-through">
              ${(Number(safeProduct.price || 0) * 1.3).toFixed(2)}
            </p>
          </div>

         <div className="flex flex-row gap-5">
          <button
          onClick={() => setCartItems(prev => [...prev,product])}
           className="flex items-center gap-2 bg-linear-to-r from-gray-900 to-black text-white px-5 py-3 rounded-xl hover:scale-105 transition-transform">
            {/* <ShoppingCart size={18} /> */}

            Add to Cart
          </button>


           <button className="flex items-center gap-2 bg-linear-to-r from-gray-900 to-black text-white px-5 py-3 rounded-xl hover:scale-105 transition-transform">
            <ShoppingCart size={18} />
            Buy now
          </button>
         </div>

        </div>

      </div>

    </div>
  );
};

export default ProductCard;