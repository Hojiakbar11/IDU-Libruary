import React from 'react';
// Rasmlar (Siz import qilgan tartibda)
import WalletIcon from '../assets/img/walletIcon.svg';
import FileIcon from '../assets/img/fileIcon.svg';
import PieChartIcon from '../assets/img/pieChartIcon.svg';
import rightArrowIcon from '../assets/img/rightArrowIcon.svg';
import rightArrowWhiteIcon from '../assets/img/rightArrowWhiteIcon.svg';

const services = () => {
    return (
        <section>
            <div className='w-full max-w-[1111px] mx-auto px-5'>
                <span className='font-medium text-[#FF6107] tracking-[10%] px-[22px] py-2 border border-white'>services</span>
                <div className='flex justify-between items-center mb-17.5'>
                    <h2 className='sectionTittle'>Exactly Everything You<br />Need For Business</h2>
                    <p className='text-lg leading-7.5 text-[#464646] '>We understand how desperatly you want to grow in<br />the business world & our motto is to help you with<br />practicale idea and plan </p>
                </div>
                <ul className=' grid grid-cols-1 md:grid-cols-3 gap-[60px]'>
                    {/* 1 */}
                    <li>
                        <div className='mb-7.5 w-20 h-20 bg-[#DBFFE9] rounded-3xl'>
                            <img
                                className='px-6 py-7 '
                                src={WalletIcon} alt="Wallet Icon" />
                        </div>
                        <h3 className='font-bold text-2xl text-[#021D1A] mb-8.5'>Business Growing Support</h3>
                        <p className='text-lg text-[#464646] leading-9 mb-7'>Get every necessary support to grow as
                            business startup</p>
                        {/* <button className='flex items-center'>
                            <span className='font-bold text-lg text-[#124F48] tracking-[10%] py-4.5 mr-3.5'>Learn More</span>
                            <img
                                className='w-3 h-3'
                                src={rightArrowIcon} alt="arrow right Icon" />
                        </button> */}
                        <button className='flex items-center text-[#124F48] bg-white rounded-4xl font-bold text-lg py-4.5 hover:px-10 tracking-[10%] hover:text-white hover:bg-[#FF823B] transition-all duration-300 group'>
                            <span className='mr-3.5'>Learn More</span>
                            <img className='block group-hover:hidden transition-opacity duration-300' src={rightArrowIcon} alt="arrow icon" />
                            <img className='hidden group-hover:block transition-opacity duration-300' src={rightArrowWhiteIcon} alt="arrow icon" />
                        </button>
                    </li>
                    {/* 2 */}
                    <li>
                        <div className='mb-7.5 w-20 h-20 bg-[#FFF7CA] rounded-3xl'>
                            <img
                                className='px-8 py-6 '
                                src={FileIcon} alt="Wallet Icon" />
                        </div>
                        <h3 className='font-bold text-2xl text-[#021D1A] mb-8.5'>Community Attachment</h3>
                        <p className='text-lg text-[#464646] leading-9 mb-7'>A lifetime attachment with the community dreamer</p>
                        {/* <button className='flex items-center bg-[#FF823B] px-[39px] py-4.5 rounded-4xl'>
                            <span className='font-bold text-lg text-white tracking-[10%] mr-3.5'>Learn More</span>
                            <img
                                className='w-3 h-3'
                                src={rightArrowWhiteIcon} alt="" />
                        </button> */}
                        <button className='flex items-center text-[#124F48] bg-white rounded-4xl font-bold text-lg py-4.5 hover:px-10 tracking-[10%] hover:text-white hover:bg-[#FF823B] transition-all duration-300 group'>
                            <span className='mr-3.5'>Learn More</span>
                            <img className='block group-hover:hidden transition-opacity duration-300' src={rightArrowIcon} alt="arrow icon" />
                            <img className='hidden group-hover:block transition-opacity duration-300' src={rightArrowWhiteIcon} alt="arrow icon" />
                        </button>
                    </li>
                    {/* 3 */}
                    <li>
                        <div className='mb-7.5 w-20 h-20 bg-[#FFE9E0] rounded-3xl'>
                            <img
                                className='py-6 px-6 '
                                src={PieChartIcon} alt="arrow right Icon" />
                        </div>
                        <h3 className='font-bold text-2xl text-[#021D1A] mb-8.5'>Exceptional Discovery Plans</h3>
                        <p className='text-lg text-[#464646] leading-9 mb-7'>An exceptional plan can take you ahead millions of step which  we discove</p>
                        {/* <button className='flex items-center '>
                            <span className='font-bold text-lg text-[#124F48] tracking-[10%] py-4.5 mr-3.5'>Learn More</span>
                            <img
                                className='w-3 h-3'
                                src={rightArrowIcon} alt="arrow right Icon" />
                        </button> */}
                        <button className='flex items-center text-[#124F48] bg-white rounded-4xl font-bold text-lg py-4.5 hover:px-10 tracking-[10%] hover:text-white hover:bg-[#FF823B] transition-all duration-300 group'>
                            <span className='mr-3.5'>Learn More</span>
                            <img className='block group-hover:hidden transition-opacity duration-300' src={rightArrowIcon} alt="arrow icon" />
                            <img className='hidden group-hover:block transition-opacity duration-300' src={rightArrowWhiteIcon} alt="arrow icon" />
                        </button>
                    </li>
                </ul>
            </div>
        </section>
    )
}

export default services