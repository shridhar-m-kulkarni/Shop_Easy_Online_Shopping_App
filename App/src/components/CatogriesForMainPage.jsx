
import React from 'react';
import CardsForMainPage from './CardsForMainPage';

const CatogriesForMainPage = () => {
  return (
    <div className='w-full min-h-[400px] bg-gray-100 mb-5 flex flex-col items-center py-8 px-4'>

      <h1 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-black text-center mb-8'>
        Product Categories
      </h1>

      <div className='w-full max-w-7xl flex flex-wrap justify-center items-center gap-15'>

        <CardsForMainPage
          imgsrc="/clothshopping.avif"
          title="Fashion and Clothings"
        />

        <CardsForMainPage
          imgsrc="/ElectronicGadget.png"
          title="Electronics and Gadgets"
        />

        <CardsForMainPage
          imgsrc="/Grocery.jpg"
          title="Groceries and Vegetables"
        />

      </div>

    </div>
  );
};

export default CatogriesForMainPage;
