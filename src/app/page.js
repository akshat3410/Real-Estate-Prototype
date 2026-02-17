import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import FeaturedProperties from "@/components/FeaturedProperties/FeaturedProperties";
import Services from "@/components/Services/Services";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <FeaturedProperties />
      <Services />
      <Footer />
    </main>
  );
}
