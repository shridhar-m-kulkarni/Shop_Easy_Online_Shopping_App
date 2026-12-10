
import { IoNotifications } from "react-icons/io5";
import { FaShoppingCart, FaSearch } from "react-icons/fa";
import { ImMenu } from "react-icons/im";
import { useRef, useEffect } from "react";
import axios from "axios";

const PublicNavbar = () => {
  const searchRef = useRef(null);
  const timerRef = useRef(null);
  const list = useRef(null);
  const lidivRef = useRef(null);

  const sendProduct = async () => {
    const productName = searchRef.current?.value.trim();

    if (!productName) {
      return;
    }

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_PRODUCT_BASE_URL}/product-search`,
        {
          product_name: productName,
        },
        {
          withCredentials: true,
        }
      );

      showList(response.data.products);
    } catch (error) {
      // Error handled without console output
    }
  };

  const showList = (obj) => {
    for (let key in obj) {
      lidivRef.current.style.border = "1px solid black";

      const li = document.createElement("li");
      li.textContent = obj[key].Product_Name;
      li.style.backgroundColor = "white";
      li.style.borderBlockEnd = "1px solid black";
      li.style.boxShadow = "-2px 0px 0px black";
      li.style.padding = "15px";
      li.style.cursor = "pointer";

      li.addEventListener("mouseenter", () => {
        li.style.backgroundColor = "orange";
      });

      li.addEventListener("mouseleave", () => {
        li.style.backgroundColor = "white";
      });

      li.addEventListener("click", () => {
        lidivRef.current.style.border = "none";
        list.current.innerHTML = "";
        searchRef.current.value = li.textContent;
        
        
      });

      list.current.appendChild(li);
    }
  };

  const searchProduct = () => {
    list.current.innerHTML = "";
    lidivRef.current.style.border = "none";

    clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      sendProduct();
    }, 500);
  };

  const submitHandler = (e) => {
    e.preventDefault();

    clearTimeout(timerRef.current);
    sendProduct();
  };

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);


const logout = async () => {
  try {
    const response = await axios.get(
      `${import.meta.env.VITE_PRODUCT_BASE_URL}/logout`,
      {
        withCredentials: true,
      }
    );

    if (response.status === 200) {
      console.log("Logged out successfully");

      // Redirect to login page
      window.location.href = "/users/user-login";
    }

  } catch (error) {
    console.error("Logout failed:", error.response?.data || error.message);
  }
};


  return (
    <>
      <nav className="fixed top-0 left-0 z-50 flex w-full min-h-16 flex-wrap items-center justify-between gap-x-3 gap-y-2 bg-[var(--navbar-color)] px-3 py-2 sm:min-h-20 sm:px-5 md:flex-nowrap md:gap-5 md:px-8">
        {/* Logo */}
        <div className="shrink-0">
          <img
            src="/Logo.png"
            alt="ShopEasy Logo"
            className="h-10 w-16 object-contain sm:h-14 sm:w-24 md:h-16 md:w-28"
          />
        </div>

        {/* Search Bar */}
        <form
          onSubmit={submitHandler}
          className="order-3 flex w-full min-w-0 flex-1 md:order-none md:max-w-xl"
        >
          <input
            type="search"
            placeholder="Search Products..."
            aria-label="Search products"
            className="h-9 min-w-0 flex-1 rounded-l-md bg-amber-50 px-2 text-sm outline-none sm:h-10 sm:px-3 sm:text-base"
            ref={searchRef}
            onChange={searchProduct}
          />

          <button
            type="submit"
            aria-label="Search"
            className="shrink-0 rounded-r-md bg-amber-500 px-3 text-amber-50 transition-colors hover:bg-amber-400 sm:px-4"
          >
            <FaSearch />
          </button>
        </form>

        {/* Navbar Icons */}
        <ul className="ml-auto flex shrink-0 items-center gap-3 text-xl text-amber-50 sm:gap-5 sm:text-2xl md:ml-0 md:gap-8 md:text-3xl">
          <li className="relative">
            <button
              type="button"
              aria-label="Notifications"
              className="transition-colors hover:text-amber-400 cursor-pointer"
            >
              <IoNotifications />
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-semibold text-black">
                0
              </span>
            </button>
          </li>



          <li className="relative">
            <button
              type="button"
              aria-label="Shopping cart"
              className="transition-colors hover:text-amber-400 cursor-pointer"
            >
              <FaShoppingCart />
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-semibold text-black">
                0
              </span>
            </button>
          </li>
        <button type="button" onClick={logout}>logout</button>

          <li>
            <button
              type="button"
              aria-label="Open menu"
              className="transition-colors hover:text-amber-400 cursor-pointer"
            >
              <ImMenu />
            </button>
          </li>
        </ul>
      </nav>

      <div
        ref={lidivRef}
        className="fixed left-1/2 top-28 z-40 h-auto max-h-[60vh] w-[calc(100%-1.5rem)] max-w-2xl -translate-x-1/2 overflow-y-auto hide-scrollbar rounded-lg bg-amber-10 sm:top-24 sm:w-[calc(100%-2.5rem)] md:top-24"
      >
        <ul ref={list} className="flex flex-col gap-1 p-2 sm:p-5"></ul>
      </div>
    </>
  );
};

export default PublicNavbar;
