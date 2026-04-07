import React, { useEffect, useState } from "react";
import bgcafe from "../resources/bg-cafe.jpg";
import bgcafesm from "../resources/bg-cafe-sm.jpg";
import bgcafelg from "../resources/bg-cafe-lg.jpg";
import vector from "../resources/vector.svg";
import Card from "../components/Card";
const Hero = () => {
  const [item, setitem] = useState([]);
  const [windowSize, setWindowSize] = useState(window.innerWidth);

  const url =
    "https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/4-frontend-libaries/challenges/group_1/data/simple-coffee-listing-data.json";

  useEffect(() => {
    const handleResize = () => setWindowSize(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const fetchData = async () => {
    const data = await fetch(url);
    const response = await data.json();
    console.log(response);
    setitem(response);
  };
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="relative">
      <div
        className="bgImage bg-cover bg-no-repeat bg-center h-[25vh] sm:h-[30vh] md:h-[40vh]"
        style={{
          backgroundImage: `url('${windowSize < 768 ? bgcafesm : bgcafe}')`,
        }}
      ></div>

      <div className="bg-[#111315]  h-[110vh]"></div>

      <div className=" cardbox w-[95vw] pt-5 absolute left-1/2 top-[20%]  transform -translate-x-1/2  z-10   rounded-2xl bg-[#1B1D1F] h-auto md:h-[110vh] overflow-hidden ">
        <div className="relative  h-[30%] text-center max-w-4xl mx-auto mt-6 py-5 px-4">
          <h1 className="text-[#FEF7EE] text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
            Our Collection
          </h1>
          <p className="text-[#6F757C] text-sm sm:text-lg md:text-3xl font-medium mb-5">
            Introducing our Coffee Collection, a selection of unique coffees
            from different roast types and origins, expertly roasted in small
            batches and shipped fresh weekly.
          </p>

          <div className="absolute  -right-6 -top-7 -z-10 ">
            <img src={vector} alt="" />
          </div>

          <div className="h-auto py-2 sm:py-3 md:h-16 md:py-4 flex justify-center items-center gap-2 sm:gap-4 md:gap-5 flex-wrap">
            <button className="text-white text-sm sm:text-base md:text-xl font-medium bg-[#4D5562]  p-2 sm:p-3 rounded-xl ">
              All Products
            </button>
            <button className="text-white text-sm sm:text-base md:text-xl font-medium">
              Available Now
            </button>
          </div>
        </div>

        <div className="border-sky-300  mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full mx-auto gap-6 px-4">
            {item.map((elem, id) => (
              <Card key={id} elem={elem} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
