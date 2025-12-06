import { useSelector, useDispatch } from "react-redux";
import { FaShoppingCart, FaHeart } from "react-icons/fa";
import { toggleLike } from "../../redux/wishlistSlice";
import { addToCart } from "../../redux/cartSlice";

const Wishlist = () => {
  const wishlist = useSelector(state => state.wishlist);
  const dispatch = useDispatch();

  if (wishlist.length === 0)
    return (
      <h2 className="text-center text-gray-500 text-xl mt-20">
        No data yet :(
      </h2>
    );

  return (
    <section className="container mx-auto px-4 py-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {wishlist.map(item => (
        <div key={item.id} className="bg-white rounded-xl shadow-sm p-2 hover:shadow-lg transition">

          <img src={item.img} className="w-full h-48 object-contain" />

          <p className="font-semibold text-lg mt-3">{item.name}</p>
          <p className="text-green-600 font-bold text-xl">${item.price}</p>

          <div className="flex justify-between items-center mt-3">
            <button
              onClick={() => dispatch(addToCart(item))}
              className="border border-green-600 text-green-600 px-4 py-2 rounded-lg hover:bg-green-600 hover:text-white transition"
            >
              <FaShoppingCart />
            </button>

            <button
              onClick={() => dispatch(toggleLike(item))}
              className="text-xl text-red-500"
            >
              <FaHeart />
            </button>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Wishlist;
