import sale_banner from '../../assets/sale_banner.png';
const Categories = () => {
  const items = [
    "House Plants",
    "Potter Plants",
    "Seeds",
    "Small Plants",
    "Big Plants",
    "Succulents",
    "Terrariums",
    "Gardening",
    "Accessories",
  ];

  return (
    <div className='flex flex-col'>
    
    <aside className="w-full md:w-[250px] border-r border-gray-400 pr-4 space-y-4">
      <p className="text-xl font-semibold text-gray-900">Categories</p>

      <ul className="space-y-2 text-gray-600 font-medium">
        {items.map((cat, i) => (
          <li
            key={i}
            className={`cursor-pointer hover:text-green-600 ${
              i === 0 && "text-green-600 font-semibold"
            }`}
          >
            {cat}
          </li>
        ))}
      </ul>
    </aside>
    <img src={sale_banner} alt="sale_banner" className='w-[270px] ml-[-10px] mt-[20px]' />
    </div>
  );
};

export default Categories;
