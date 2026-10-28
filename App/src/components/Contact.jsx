
const Contact = () => {
  const contactDetails = [
    {
      title: "Email",
      value: "support@shopeasy.com",
      href: "mailto:support@shopeasy.com",
    },
    {
      title: "Phone",
      value: "+91 98765 43210",
      href: "tel:+919876543210",
    },
    {
      title: "Address",
      value: "Bengaluru, Karnataka, India",
    },
    {
      title: "Working Hours",
      value: "Monday – Saturday, 9:00 AM – 6:00 PM",
    },
  ];

  return (
    <section
      id="contact"
      className="w-full scroll-mt-20 bg-[var(--navbar-color)] px-5 py-12 text-amber-50 sm:px-8 md:px-12 lg:px-16"
    >
      <h1 className="text-3xl font-bold sm:text-4xl">
        Contact Us
      </h1>

      <p className="mt-5 max-w-4xl text-base leading-8 sm:text-lg">
        We’d love to hear from you! Whether you have questions about
        our products, need help with an order, or want to share your
        feedback, the ShopEasy team is here to help.
      </p>

      <h2 className="mt-10 text-2xl font-semibold sm:text-3xl">
        Get in Touch
      </h2>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {contactDetails.map((item) => (
          <div
            key={item.title}
            className="min-w-0 rounded-xl bg-white/10 p-5"
          >
            <h3 className="text-lg font-semibold text-amber-300">
              {item.title}
            </h3>

            {item.href ? (
              <a
                href={item.href}
                className="mt-2 block break-words text-base hover:text-amber-300 hover:underline"
              >
                {item.value}
              </a>
            ) : (
              <p className="mt-2 break-words text-base leading-7">
                {item.value}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-10 border-t border-white/20 pt-8">
        <h2 className="text-2xl font-semibold sm:text-3xl">
          Send Us a Message
        </h2>

        <p className="mt-4 max-w-3xl text-base leading-8 sm:text-lg">
          Have a question or suggestion? Contact us by email, and
          our team will get back to you as soon as possible.
        </p>

        <a
          href="mailto:support@shopeasy.com"
          className="mt-6 inline-block rounded-lg bg-amber-500 px-6 py-3 font-semibold text-white transition hover:bg-amber-400"
        >
          Email Us
        </a>
      </div>

      <p className="mt-10 border-t border-white/20 pt-6 text-center text-base font-semibold sm:text-lg">
        ShopEasy — Your One Stop Shopping Destination.
      </p>
    </section>
  );
};

export default Contact;