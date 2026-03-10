import React from 'react';
import CTA from '../Components/CTA';
import { NavLink } from 'react-router-dom';

// images
import logo from '../assets/img/logoRectangle.svg'

const terms = () => {
    return (
        <section className='flex justify-around items-center mb-18 w-full mx-auto max-w-[1480px] px-5'>
            <div className=''>
                <NavLink to='/'>
                    <h1 className='flex items-center'>
                        <img className="w-8 h-8" src={logo} alt="LogoRestrangle" />
                        <span className='text-4xl text-[#124F48] ml-1 tracking-tight'>amid.</span>
                    </h1>
                </NavLink>
                <span className='text-[#FF823B] mt-2 text-xs'>business consultancy agency</span>
            </div>
            <nav>
                <ul className='flex text-[16px] text-[#464646] space-x-16'> {/* gap-16 */}
                    <li className='text-[#0B041B] font-medium'><NavLink to='/aboutAmid'>About amid</NavLink></li>
                    <li><NavLink to='/Feautures'>Features</NavLink></li>
                    <li><NavLink to='/Portfolio'>Portfolio</NavLink></li>
                    <li><NavLink to='Reviews'>Reviews</NavLink></li>
                </ul>
            </nav>
            <p className='text-[#124F48] text-lg leading-9'>+998 1276 234<br />82/93 Boeind Street. NY<br />info@amid.mail.com</p>
        </section>
    )
}

export default terms