
const About = () => {
  const features = [
    {
      title: "Quality Products",
      description: "Discover products selected to deliver value and satisfaction.",
    },
    {
      title: "Affordable Prices",
      description: "Enjoy great deals and competitive prices on your favorite items.",
    },
    {
      title: "Fast & Reliable Delivery",
      description: "Get your orders delivered conveniently to your doorstep.",
    },
    {
      title: "Secure Payments",
      description: "Shop confidently with a secure checkout experience.",
    },
    {
      title: "Easy Returns",
      description: "Enjoy a hassle-free return experience, subject to our return policy.",
    },
    {
      title: "Customer Support",
      description: "We're here to help you throughout your shopping journey.",
    },
  ];

  return (
    <section
      id="about"
      className="w-full scroll-mt-24 px-5 py-12 sm:px-8 md:px-12 lg:px-16"
    >
      <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
        About ShopEasy
      </h1>

      <h2 className="mt-5 text-xl font-semibold sm:text-2xl">
        Your One Stop Shopping Destination
      </h2>

      <p className="mt-4 text-base leading-8 text-gray-700 sm:text-lg">
        Welcome to ShopEasy — your trusted destination for convenient,
        affordable, and enjoyable online shopping. Our goal is to bring
        everything you need into one place, making it easier than ever
        to discover and shop for your favorite products.
      </p>

      <p className="mt-4 text-base leading-8 text-gray-700 sm:text-lg">
        From the latest fashion trends and lifestyle essentials to
        electronics and everyday accessories, ShopEasy offers a wide
        range of products to suit your needs and style.
      </p>

      <h2 className="mt-10 text-2xl font-bold sm:text-3xl">
        Why Choose ShopEasy?
      </h2>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <h3 className="text-lg font-semibold text-gray-900 sm:text-xl">
              {feature.title}
            </h3>

            <p className="mt-2 leading-7 text-gray-600">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-xl bg-amber-50 p-5 sm:p-8">
        <h2 className="text-2xl font-bold sm:text-3xl">
          Our Mission
        </h2>

        <p className="mt-4 text-base leading-8 text-gray-700 sm:text-lg">
          Our mission is to make online shopping simple, accessible,
          and enjoyable for everyone by combining great products,
          attractive prices, and a customer-first experience.
        </p>

        <p className="mt-4 text-lg font-bold text-amber-700 sm:text-xl">
          ShopEasy — Shop More. Save More. Live Better.
        </p>
      </div>
    </section>
  );
};

export default About;