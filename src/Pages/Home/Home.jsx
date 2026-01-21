
import React from "react";
import Carasoul from "./Header";
import CertifiedExcellence from "./CertifiedExcellence";
import Portfolio from "./Portfolio";
import Clints from "./Clints";
import Progress from "./Progress";
import Faqs from "./Faqs";
import Accordion from "./Accordion";

function Home() {
  return (
    <>
      <Carasoul />
      <CertifiedExcellence />
      <Portfolio />
      <Clints />
      <Progress />
      <Faqs />
      <Accordion />
    </>
  );
}

export default Home;
