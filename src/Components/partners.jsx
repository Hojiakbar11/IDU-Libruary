// import React from 'react';
import netflix from '../assets/img/netflix.svg';
import forbes from '../assets/img/forbes.svg';
import itel from '../assets/img/itel.svg';
import fedEx from '../assets/img/fedEx.svg';
import audiomack from '../assets/img/audiomack.svg';
import penguines from '../assets/img/penguines.svg';
import round from '../assets/img/round.svg';
import GoToMeeting from '../assets/img/GoToMeeting.svg';

const BrandsSection = () => {
  const brands = [
    { id: 1, logo: netflix, alt: "Netflix" },
    { id: 2, logo: forbes, alt: "Forbes" },
    { id: 3, logo: itel, alt: "Itel" },
    { id: 4, logo: fedEx, alt: "FedEx" },
    { id: 5, logo: audiomack, alt: "audiomack" },
    { id: 6, logo: penguines, alt: "penguines" },
    { id: 7, logo: round, alt: "round" },
    { id: 8, logo: GoToMeeting, alt: "GoToMeeting" },
  ];

  return (
    <section className='pt-22 pb-24.5'>
      <div className='w-full max-w-[1110px] mx-auto '>
        <ul className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-7.5 justify-items-center w-full'>

          {brands.map((brand) => (
            <li
              key={brand.id}
              className='flex justify-center items-center w-full max-w-64 h-26 bg-[#F1FAF9] rounded-xl'
            >
              <img
                src={brand.logo}
                alt={brand.alt}
                className='max-w-[120px]  hover:grayscale-0 transition-all duration-300 cursor-pointer'
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default BrandsSection;