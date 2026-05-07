import Hero_section from "./component/landing/hero_section"; 
import Navbar from "./component/navbar";

import Research_accordion from "./component/landing/research_accordion";
export default function Home() {

  return (
    <div>
      {/* <Navbars /> */}
      
      <Navbar />
      <Hero_section />
      <Research_accordion />
      {/* <h1 >it is home </h1> */}
    </div>
  );
}
