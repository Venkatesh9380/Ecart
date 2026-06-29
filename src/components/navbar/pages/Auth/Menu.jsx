import React, { useContext } from 'react'
import { Link, useNavigate,NavLink } from 'react-router-dom'
import { CiSearch } from "react-icons/ci";
import { Authcontext } from '../../../../contextapi/Contextapi';
import { signOut } from 'firebase/auth';
import toast from 'react-hot-toast';
import { _Auth } from '../../../../Backend/Bass';




const Menu = ({ search, setSearch }) => {


  let data = useContext(Authcontext)
  let thupleman = useNavigate()

  //console.log(data);


  async function handlelogout() {
    try {
      await signOut(_Auth)
      thupleman("/login")
    }
    catch (err) {
      toast.error(err.message)
      console.log(err);
    }
  }

  //console.log(data?.displayName);
 

  function validuser() {
    return (
      <>
       
          <section className='flex items-center gap-2'>
            <img className='w-8 rounded-full cursor-pointer' src={data?.photoURL} alt="" />
            <p>{data?.displayName}</p>
          </section>
          <button onClick={handlelogout} className='hover:bg-blue-500 p-1.5 rounded-[5px] cursor-pointer'>Logout</button>
         <NavLink to="/cart" className='hover:bg-blue-500 p-1.5 rounded-[5px]'>Cart</NavLink >  
      </>
    )
  }
  
  function invaliduser() {
    return (
      <>
        <NavLink to="/login" className='hover:bg-blue-500 p-1.5 rounded-[5px]'>Login</NavLink >
        <NavLink to="/register" className='hover:bg-blue-500 p-1.5 rounded-[5px]'>Register</NavLink >
        <NavLink to="/cart" className='hover:bg-blue-500 p-1.5 rounded-[5px]'>Cart</NavLink > 
      </>
    )
  }


  return (
    <>
      <div className='rght_nav flex gap-10 flex justify-center items-center '>
        <div className='flex justify-center items-center'>
          <CiSearch className='relative top-0 left-6' />
          <form action="">
            <input type="text" placeholder='search' value={search} onChange={(e) => setSearch(e.target.value)} className='px-7 border-none outline-0 bg-amber-50 rounded-2xl py-1 w-2xs font-semibold' />
          </form>
        </div>

        <NavLink to="/home" className='hover:bg-blue-500 p-1.5 rounded-[5px]'>Home</NavLink>
        {data ? validuser() : invaliduser()}
      </div>
    </>

  )
}

export default Menu
