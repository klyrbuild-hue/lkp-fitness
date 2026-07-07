import SmoothScroll from "@/components/SmoothScroll";
import Scene from "@/components/Scene";
import Cursor from "@/components/Cursor";
import Preloader from "@/components/Preloader";
import Nav from "@/components/Nav";
import Hero from "@/components/sections/Hero";
import Manifesto from "@/components/sections/Manifesto";
import Programs from "@/components/sections/Programs";
import Journey from "@/components/sections/Journey";
import Taster from "@/components/sections/Taster";
import About from "@/components/sections/About";
import Train from "@/components/sections/Train";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Preloader />
      <SmoothScroll />
      <Scene />
      <Cursor />
      <Nav />
      <div className="grain" />
      <main id="top" className="relative z-10">
        <Hero />
        <Manifesto />
        <Programs />
        <Journey />
        <Taster />
        <About />
        <Train />
        <Contact />
      </main>
    </>
  );
}
