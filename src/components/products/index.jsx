import { useEffect, useState } from "react";
import { FaRegHeart, FaHeart, FaShoppingCart } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../redux/cartSlice";
import { toggleLike } from "../../redux/wishlistSlice";

const API =
  "https://68faeedd94ec96066023f9af.mockapi.io/api/postappv1/asaxiy_clone";

const Products = () => {
  const [data, setData] = useState([]);
  const wishlist = useSelector(s => s.wishlist);
  const dispatch = useDispatch();

  useEffect(() => {
    fetch(API)
      .then(r => r.json())
      .then(d => setData(d));
  }, []);

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 flex-1">
      {data.slice(0, 9).map(item => {
        const liked = wishlist.some(x => x.id === item.id);

        return (
          <div
            key={item.id}
            className="bg-white rounded-xl flex flex-col justify-between shadow-sm p-2 hover:shadow-lg transition"
          >
            <img
              src={item.img}
              alt={item.name}
              className="w-full h-48 object-contain"
            />

            <p className="font-semibold text-lg mt-3">{item.name}</p>

            <p className="text-green-600 font-bold text-xl">
              ${item.price}.00
            </p>

            <div className="flex justify-between items-center mt-3">
              <button
                onClick={() => dispatch(addToCart(item))}
                className="border border-green-600 text-green-600 cursor-pointer px-4 py-2 rounded-lg hover:bg-green-600 hover:text-white transition"
              >
                <FaShoppingCart />
              </button>

              <button onClick={() => dispatch(toggleLike(item))} className="text-xl cursor-pointer">
                {liked ? (
                  <FaHeart className="text-red-500" />
                ) : (
                  <FaRegHeart className="text-gray-500" />
                )}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Products;
