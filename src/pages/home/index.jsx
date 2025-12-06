import React from 'react';
import Showcase from '../../components/showcase';
import Categories from '../../components/categories';
import Products from '../../components/products';
import PlantSection from '../../components/plant_section';
import BlogSection from '../../components/blog_section';

const Home = () => {
    return (
        <>
            <Showcase />
            <div className='max-w-[1220px] mx-auto px-[16px] md:px-0 flex items-start gap-[10px]'>
                <Categories />
                <Products />
            </div>
            <PlantSection />
            <BlogSection />
        </>
    );
};

export default Home;