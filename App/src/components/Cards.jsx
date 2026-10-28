
const Cards = ({ imgsrc, name }) => {
  return (
    <div className="group w-full overflow-hidden rounded-xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:bg-amber-500 hover:text-white hover:shadow-xl">
      <img
        src={imgsrc}
        alt={name}
        loading="lazy"
        className="h-48 w-full object-contain p-4 sm:h-56"
      />

      <h2 className="px-3 pb-5 text-center text-lg font-semibold sm:text-xl">
        {name}
      </h2>
    </div>
  );
};

export default Cards;