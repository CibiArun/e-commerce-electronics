import React from 'react'
import ProductGrid from '../assets/components/ProductGrid';
import Footer from '../assets/components/Footer';
import { useDispatch } from 'react-redux';
import { setSelectedCategory } from '../features/products/ProductsSlice';

const categories = [
  "All",
  "Graphic Cards",
  "Laptops",
  "Monitors",
  "Power Supplies",
];


const Home = () => {

  const dispatch = useDispatch();
  return (
    <div>
      <div className='bg h-[500px]'></div>
      <div className='container mx-auto my-11 px-4'>
        <div className='flex gap-4'>
        {categories.map((cat) =>{
          return (
              <button className=' bg-gray-300 py-2 px-4 rounded-md text-black active:scale-105 hover:bg-zinc-400 transition-all ease-in' key={cat}
              onClick={()=> dispatch(setSelectedCategory(cat))}
              >
                {cat} 
              </button>
          )
        })}
      </div>
      <ProductGrid/>
      </div>
      <Footer/>
    </div>
  )
}

export default Home



