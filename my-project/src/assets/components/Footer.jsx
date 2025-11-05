import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react'
import React from 'react'


const Footer = () => {
  return (
    <footer className='bg-slate-900 shadow-md'>
        <div className='container mx-auto px-4'>
            <div className='min-h-16'>
                <div className='flex justify-between items-center flex-col md:flex-row py-10'>
                    <h2 className='text-4xl font-bold text-white'> Subscribe Our Newsletter</h2>
                    <form className='md:w-1/3 w-full mt-8 md:mt-0 relative'>
                        <input type="text" placeholder='Enter Your Email' className='py-4 px-4 rounded shadow-md w-full'/>
                        <button className='bg-gray-200 py-3 px-4 rounded-full absolute right-3 top-1'>
                            Submit
                        </button>
                    </form>
                </div>
            </div>
        </div>
        <div className='bg-slate-800 text-white py-8'>
            <div className='container mx-auto px-4'>
                <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4'>
                    <div>
                        <h1 className='my-4'>audiophile</h1>
                        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat iure culpa exercitationem reprehenderit dolorum sed quisquam, reiciendis natus deleniti ipsa!</p>
                        <div className='flex items-center gap-8 mt-5'>
                            <Facebook size={40} className='bg-white text-black rounded-md p-2'/>
                             <Twitter size={40} className='bg-white text-black rounded-md p-2'/>
                              <Youtube size={40} className='bg-white text-black rounded-md p-2'/>
                               <Instagram size={40} className='bg-white text-black rounded-md p-2'/>
                        </div>
                    </div>
                    <div>
                        <h2 className=' text-2xl font-semibold my-4'>Pages</h2>
                        <ul>
                            <li>
                                <link to="/" />Home
                            </li>
                            <li>
                                <link to="/" />About
                            </li>
                            <li>
                                <link to="/" />FAQs
                            </li>
                            <li>
                                <link to="/" />Contact
                            </li>
                        </ul>
                    </div>
                    <div>
                         <h2 className=' text-2xl font-semibold my-4'>Category</h2>
                        <ul>
                            <li>
                                <link to="/" />Monitors
                            </li>
                            <li>
                                <link to="/" />GPUs
                            </li>
                            <li>
                                <link to="/" />Laptops
                            </li>
                            <li>
                                <link to="/" />Power Supply
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h2 className=' text-2xl font-semibold my-4'>Contact Us</h2>
                        <p>101/ Washington square south, New Yorl, 641123, United States</p>
                        <p>+1234 567 890</p>
                        <p>+0987 654 321</p>
                    </div>
                </div>
            </div>
        </div>
        <div className='container mx-auto text-center py-4 text-white'>
            <p> audioxxx@gmail.com </p>
        </div>
    </footer>
  )
}

export default Footer
