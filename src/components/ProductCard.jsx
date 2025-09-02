import { ShoppingCart, Star } from "lucide-react";

export default function ProductCard({
  image,
  title,
  description,
  price, // discounted price
  originalPrice,
  rating = 4.5,
  reviews = 120,
  onAddToCart,
  onBuyNow,
}) {
  // Generate stars (filled + empty)
  const stars = Array.from({ length: 5 }, (_, i) => (
    <Star
      key={i}
      size={16}
      className={
        i < Math.round(rating)
          ? "fill-yellow-400 text-yellow-400"
          : "text-gray-300"
      }
    />
  ));

  return (
    <div
      className="
        bg-white rounded-2xl shadow-md overflow-hidden 
        hover:shadow-lg transition-shadow duration-300
        flex flex-col
      "
    >
      {/* Product Image */}
      <div className="w-full h-48 sm:h-56 lg:h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Product Details */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-800 truncate">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-500 mt-1 line-clamp-2">{description}</p>

        {/* Rating + Reviews */}
        <div className="flex items-center gap-1 mt-2">
          {stars}
          <span className="text-xs text-gray-500 ml-1">({reviews} reviews)</span>
        </div>

        {/* Price Section */}
        <div className="mt-3 flex items-center gap-2">
          <span className="text-xl font-bold text-pink-600">${price}</span>
          {originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              ${originalPrice}
            </span>
          )}
        </div>

        {/* Buttons */}
        <div className="mt-auto flex gap-2 pt-4">
          <button
            onClick={onAddToCart}
            className="
              flex items-center justify-center gap-2 px-3 py-2 rounded-md 
              bg-gradient-to-r from-pink-500 to-purple-600 
              text-white font-medium text-sm w-1/2
              hover:from-pink-600 hover:to-purple-700 
              transition-colors
            "
          >
            <ShoppingCart size={16} />
            Add
          </button>

          <button
            onClick={onBuyNow}
            className="
              px-3 py-2 rounded-md 
              border border-pink-500 text-pink-600 font-medium text-sm w-1/2
              hover:bg-pink-50 transition-colors
            "
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
