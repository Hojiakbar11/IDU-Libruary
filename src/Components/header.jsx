// import React from 'react'
import { NavLink } from 'react-router-dom'

// images
import logo from '../assets/img/logoRectangle.svg'

const header = () => {
  return (
    <div className='w-full max-w-[1461px] mx-auto pl-45.5 pr-41 pt-10 pb-16'>
      <section className='flex justify-between items-center'>
        <NavLink to='/'>
          <h1 className='flex items-center'>
            <img className="w-8 h-8" src={logo} alt="LogoRestrangle" />
            <span className='text-4xl text-[#124F48] ml-1 tracking-tight'>amid.</span>
          </h1>
        </NavLink>
        <nav>
          <ul className='flex text-[16px] text-[#464646] space-x-16'> {/* gap-16 */}
            <li className='text-[#0B041B] font-medium'><NavLink to='/aboutAmid'>About amid</NavLink></li>
            <li><NavLink to='/Feautures'>Features</NavLink></li>
            <li><NavLink to='/Portfolio'>Portfolio</NavLink></li>
            <li><NavLink to='Reviews'>Reviews</NavLink></li>
          </ul>
        </nav>
        <button className='py-[18px] px-[39px] bg-[#124F48] font-bold text-lg tracking-[0.05em] rounded-4xl text-white hover:scale-105 transition-transform'>Login</button>
      </section>
    </div>
  )
}

export default header