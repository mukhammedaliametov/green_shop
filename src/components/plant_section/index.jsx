import React from 'react';
import plant1 from '../../assets/plant1.png';
import plant2 from '../../assets/plant2.png';

const PlantSection = () => {
  return (
    <section className="container mx-auto py-16 px-4">
      <div className="flex flex-col lg:flex-row gap-8 justify-center">
        <div className="flex flex-col lg:flex-row items-center bg-white shadow-lg p-6 rounded-lg max-w-4xl w-full">
          <div className="w-full lg:w-1/3 flex justify-center lg:justify-start mb-6 lg:mb-0 lg:mr-8">
            <img 
              src={plant1}
              alt="Summer Cactus & Succulents"
              className="max-h-72 w-auto object-contain"
            />
          </div>
          <div className="w-full lg:w-2/3 text-center lg:text-left flex flex-col items-center lg:items-start">
            <h3 className="text-xl md:text-2xl font-bold uppercase mb-3 tracking-widest">
              SUMMER CACTUS & SUCCULENTS
            </h3>
            <p className="text-gray-600 mb-6 max-w-sm">
              We are an online plant shop offering a wide range of cheap and trendy plants
            </p>
            <a 
              href="#"
              className="inline-flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-6 rounded transition duration-300"
            >
              Find More 
              <span className="ml-2">→</span>
            </a>
          </div>
        </div>
        
        <div className="hidden lg:block w-8"></div>
        <div className="flex flex-col lg:flex-row items-center bg-white shadow-lg p-6 rounded-lg max-w-4xl w-full">
          
          <div className="w-full lg:w-1/3 flex justify-center lg:justify-start mb-6 lg:mb-0 lg:mr-8">
            <img 
              src={plant2}
              alt="Styling Trends & Much More"
              className="max-h-72 w-auto object-contain"
            />
          </div>
          <div className="w-full lg:w-2/3 text-center lg:text-left flex flex-col items-center lg:items-start">
            <h3 className="text-xl md:text-2xl font-bold uppercase mb-3 tracking-widest">
              STYLING TRENDS & MUCH MORE
            </h3>
            <p className="text-gray-600 mb-6 max-w-sm">
              We are an online plant shop offering a wide range of cheap and trendy plants
            </p>
            <a 
              href="#"
              className="inline-flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-6 rounded transition duration-300"
            >
              Find More 
              <span className="ml-2">→</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

export default PlantSection;