
import React from 'react';

const CardsForMainPage = ({ imgsrc, title }) => {
  return (
    <div className='w-full sm:w-[48%] lg:w-[30%] min-h-[280px] bg-amber-50 rounded-2xl flex flex-col gap-4 items-center justify-center p-4 hover:bg-amber-500 hover:text-amber-50 transition-all duration-300 cursor-pointer shadow-2xl'>

      <img
        src={imgsrc}
        alt={title}
        className='w-full h-48 object-contain p-3'
      />

      <h1 className='text-lg sm:text-xl lg:text-2xl text-center font-semibold'>
        {title}
      </h1>

    </div>
  );
};

export default CardsForMainPage;
