import React from 'react';
import BlogCard from '../blog_card'; 
import blog1 from '../../assets/blog1.png';
import blog2 from '../../assets/blog2.png';
import blog3 from '../../assets/blog3.png';
import blog4 from '../../assets/blog4.png';

const blogPosts = [
  {
    id: 1,
    imageSrc: blog1, 
    date: "September 12",
    readTime: 6,
    title: "Cactus & Succulent Care Tips",
    description: "Cacti are succulents are easy care plants for any home or patio."
  },
  {
    id: 2,
    imageSrc: blog2, 
    date: "September 13",
    readTime: 2,
    title: "Top 10 Succulents for Your Home",
    description: "Best in hanging baskets. Prefers medium to high light."
  },
  {
    id: 3,
    imageSrc: blog3, 
    date: "September 15",
    readTime: 3,
    title: "Cacti & Succulent Care Tips",
    description: "Cacti and succulents thrive in containers and because most are.."
  },
  {
    id: 4,
    imageSrc: blog4, 
    date: "September 15",
    readTime: 2,
    title: "Best Houseplants Room By Room",
    description: "The benefits of houseplants are endless. In addition to.."
  }
];

const BlogSection = () => {
  return (
    <section className="container mx-auto py-16 px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-2">
          Our Blog Posts
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          We are an online plant shop offering a wide range of cheap and trendy plants.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {blogPosts.map(post => (
          <BlogCard 
            key={post.id}
            imageSrc={post.imageSrc}
            date={post.date}
            readTime={post.readTime}
            title={post.title}
            description={post.description}
          />
        ))}
      </div>
    </section>
  );
}

export default BlogSection;