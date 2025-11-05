import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {AArrowDown,ShoppingCart,User} from "lucide-react"
import { useDispatch, useSelector } from 'react-redux'
import { setSearchTerm } from '../../features/products/ProductsSlice'




const Navbar = () => {
   const [ isOpen, setIsOpen ] = useState(false)
   const dispatch = useDispatch()
   const searchTerm = useSelector((state) => state.products.searchTerm )

  //cost
   const cartItems = useSelector((state) => state.cart.items)
   const itemCount = cartItems.reduce((total,item) => total + item.quantity, 0)
   

   //user Toggle
   const handleUser=()=>{
      setIsOpen(!isOpen);
   };

  return ( 
  <header  className='bg-white shadow-md'>
   <>
     <div className='py-4 shadow-md'>
        <ul className='container mx-auto flex flex-wrap justify-between md:flex-row px-4 md:px-2
        item-center relative'>
            <div className='flex gap-6 pl-10'>
                <li>
                   <Link to="/"> Home </Link>
                </li>
                <li>
                   <Link to="/"> About </Link>
                </li>
                <li>
                   <Link to="/"> FAQs </Link>
                </li>
                 <li>
                   <Link to="/"> Contact </Link>
                </li>
            </div>


            <div className={`${isOpen ? "flex flex-col absolute right-0 md:right-0 top-12 z-10 bg-zinc-50 p-4 gap-4" : "hidden"}`}>
                <li>
                    <Link to="/">Sign </Link>
                </li>
                 <li>
                    <Link to="/">MY Account </Link>
                </li>
            </div>


        <div className='pr-6'>
             <User size={40} className='bg-gray-200 p-2  text-black rounded cursor-pointer'
            onClick={handleUser}/>
        </div>
        </ul>
     </div>

      <nav className='flex justify-between items center  container mx-auto md:py-6 py-8 px-2'>
      <div className='flex items-center pl-14'>
                <Link to = {"/"}className='pl-6 h-7 w-32  rounded-2xl bg-gray-700  text-white'> 
                   audiophile 
                </Link>    
      </div>


      <form className='w-1/2 sm:block hidden'>
         <input type="text" placeholder='Search Product' className='bg-zinc-100100 rounded-md border border-zinc-200 focus:outline-none py-3 px-3 w-full' 
         // value={searchTerm}
         // onClick = {(e) => dispatch(setSearchTerm (e.target.value))}
         />
      </form>

      <div className='ralative'>
   <Link to={"/cart"} className='relative'>
      <div className='pr-6'>
        <ShoppingCart size={54} className='cursor-pointer bg-gray-100 px-3 py-2 rounded-full'/>
     </div>
    
      {itemCount > 0 && (
      <span className=' ml-10 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center absolute top-0'>
      {itemCount}
      </span>
      )}
   </Link>
      </div>
     </nav>
     
   </>
   
  </header>
  )
}


export default Navbar
