
import NavBar from "../components/NavBar";
import Categories from "../components/Categories";
import BannerImg from "../components/BannerImg";
import About from "../components/About";
import Contact from "../components/Contact";

const HomePage = () => {
  return (
    <div className="min-h-screen w-full overflow-x-clip">
      <NavBar />

      <main>
        <BannerImg />
        <Categories />
        <About />
        <Contact />
      </main>
    </div>
  );
};

export default HomePage;