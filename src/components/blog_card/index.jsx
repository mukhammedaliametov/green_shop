import React from 'react';

const BlogCard = ({ imageSrc, date, readTime, title, description }) => {
  return (
    <div className="w-full bg-white rounded-lg overflow-hidden transition duration-300">
      {/* Rasm */}
      <div className="h-48 overflow-hidden">
        <img 
          src={imageSrc} 
          alt={title} 
          className="w-full h-full object-cover" 
        />
      </div>

      {/* Kontent */}
      <div className="p-4">
        {/* Sana va O'qish Vaqti */}
        <p className="text-green-600 text-sm font-medium mb-2">
          {date} | Read in {readTime} minutes
        </p>
        
        {/* Sarlavha */}
        <h3 className="text-xl font-bold mb-2 leading-snug hover:text-gray-800 transition duration-150">
          {title}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {description}
        </p>
        <a 
          href="#" 
          className="inline-flex items-center text-gray-800 text-sm font-medium hover:text-green-600 transition duration-150"
        >
          Read More 
          <span className="ml-1 text-base">→</span>
        </a>
      </div>
    </div>
  );
};

export default BlogCard;