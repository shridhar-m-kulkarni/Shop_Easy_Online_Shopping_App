
import React, { useEffect, useState } from "react";

const MainPageBannerImg = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const Banner = [
    "/BannerImg1.png",
    "/BannerImg2.png"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        (prevIndex + 1) % Banner.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [Banner.length]);

  return (
    <div className="mt-16 sm:mt-20 w-full overflow-hidden">

      {/* Slider */}
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{
          transform: `translateX(-${currentIndex * 100}%)`
        }}
      >
        {Banner.map((image, index) => (
          <div
            key={index}
            className="w-full shrink-0
                       h-40
                       sm:h-56
                       md:h-80
                       lg:h-96
                       xl:h-[600px]"
          >
            <img
              src={image}
              alt={`ShopEasy Banner ${index + 1}`}
              className="w-full h-full object-fit"
            />
          </div>
        ))}
      </div>

    </div>
  );
};

export default MainPageBannerImg;
