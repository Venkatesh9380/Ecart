import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { FaStar } from "react-icons/fa";
import { count } from 'firebase/firestore';
import Footer from './Footer';
import { useContext } from 'react';
// import { CartContext } from './Homecomp/CartContext';
import { CartContext } from './CartContext';


const Productdetails = () => {
  const { addToCart, cart } = useContext(CartContext);

  const dbRou = useParams();

  const [spdata, setspData] = useState();

  const loadData = async () => {
    const data = await fetch(`https://fakestoreapi.com/products/${dbRou.id}`);
    const res = await data.json();
    setspData(res);
    console.log(res);
  };

  useEffect(() => {
    loadData();
  }, []);

  let ratecount = Math.round(spdata?.rating.rate)
  let count = 5
  console.log(ratecount);


  return (
    <div className='min-w-screen min-h-screen'>
      {/* optional chaining */}
      <div className='w-full h-full flex flex-col justify-center items-center mt-6'>
        <div className=''>
          <img src={spdata?.image} alt="" className='h-[400px] shrink-0' />
        </div >

        <div className='my-2 flex gap-4 text-[20px]'>
          <p className='font-semibold'>Price: ${spdata?.price}</p>

          <div className='flex justify-center items-center gap-0.5'>
            <p className=''>{spdata?.rating.rate}</p>
            <span className='flex gap-0.5'>
              {[...Array(count)].map((_, i) => (
                <FaStar size={20} key={i} className={i < ratecount ? "text-yellow-400" : "text-transparent [stroke:#FACC15] [stroke-width:30]"} />
              ))}

            </span>
          </div>

        </div>

        <div className='w-[800px] flex flex-col justify-center items-center'>
          <h1 className='font-bold text-[28px] underline text-shadow-lg'>{spdata?.title}</h1>
          <p className='text-gray-800 justify-center'>{spdata?.description}</p>

        </div>

        <Link to="/home">
          <button className='cursor-pointer font-semibold text-[18px] border-2 mt-2 border-blue-500 py-2 px-8 rounded-[2px] text-blue-500 hover:bg-blue-500 hover:text-white '>Close</button></Link>
        <button
          onClick={() => { addToCart(spdata); 
            // console.log("Added to cart:", cart);
           }}
          className='cursor-pointer font-semibold text-[18px] border-2 mt-2 border-green-500 py-2 px-8 rounded text-green-500 hover:bg-green-500 hover:text-white'
        >
          Add to Cart
        </button>

      </div>


      <Footer />
    </div>
  )
}

export default Productdetails