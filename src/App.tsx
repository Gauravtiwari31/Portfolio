import { useLayoutEffect, useState } from "react";
import { ScrollTrigger } from "./lib/gsap";
import { initReveals, refreshOnResize } from "./lib/reveal";

import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import About from "./components/About";
import Work from "./components/Work";
import Experience from "./components/Experience";
import Record from "./components/Record";
import Toolkit from "./components/Toolkit";
import Contact from "./components/Contact";

const App = () => {
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const cleanupReveals = initReveals();
    const cleanupRefresh = refreshOnResize();
    return () => {
      cleanupReveals();
      cleanupRefresh();
    };
  }, []);

  const handleReady = () => {
    setReady(true);
    document.body.classList.add("is-ready");
    // honour a link to a section, now that the page can scroll
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    ScrollTrigger.refresh();
  };

  return (
    <>
      <Preloader onDone={handleReady} />
      <Cursor />
      <Nav ready={ready} />

      <main>
        <Hero ready={ready} />
        <Ticker />
        <About />
        <Work />
        <Experience />
        <Record />
        <Toolkit />
        <Contact />
      </main>
    </>
  );
};

export default App;
