import {
  CustomerReviews,
  Footer,
  Hero,
  PopularProducts,
  Services,
  SpecialOffer,
  Subscribe,
  SuperQuality,
} from "./sections";
import Nav from "./components/Nav";
import AOS from "aos";
import { useEffect } from "react";
import "aos/dist/aos.css";

const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <main className="relative">
      <Nav />
      <section
        className="xl:padding-l wide:padding-r padding-b "
        data-aos="fade-up"
      >
        <Hero />
      </section>
      <section className="padding" data-aos="fade-down">
        <PopularProducts />
      </section>
      <section className="padding" data-aos="fade-right">
        <SuperQuality />
      </section>
      <section className="padding-x py-10" data-aos="zoom-in">
        <Services />
      </section>
      <section className="padding" data-aos="flip-left">
        <SpecialOffer />
      </section>
      <section
        className="bg-pale-blue padding"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        <CustomerReviews />
      </section>
      <section className="padding-x sm:py-32 py-16 w-full" data-aos="fade-up">
        <Subscribe />
      </section>
      <section
        className=" bg-black padding-x padding-t pb-8"
        data-aos="fade-up"
      >
        <Footer />
      </section>
    </main>
  );
};

export default App;
