import { useSelector } from "react-redux";

const Cart = () => {
  const cart = useSelector(s => s.cart);

  if (cart.length === 0)
    return (
      <h2 className="text-center text-gray-500 text-xl mt-20">
        No data yet :(
      </h2>
    );

  return (
    <section className="container mx-auto px-4 py-10 space-y-6">
      {cart.map(item => (
        <div
          key={item.id}
          className="flex items-center gap-6 border border-gray-400 rounded-xl p-4 shadow-sm"
        >
          <img
            src={item.img}
            className="w-24 h-24 object-contain"
          />

          <div className="flex-1">
            <p className="text-lg font-semibold">{item.name}</p>
            <p className="text-green-600 font-bold text-xl">${item.price}</p>
          </div>

        </div>
      ))}
    </section>
  );
};

export default Cart;
