import Star_file from "../resources/Star_fill.svg";
import Star from "../resources/Star.svg";

function Card({ elem }) {
  return (
    <div className="rounded-2xl bg-[#1B1D1F]">
      <p>{elem.available}</p>
      <div className="relative">
        <img
          className="w-full h-48 sm:h-56 md:h-72 object-cover rounded-xl"
          src={elem.image}
          alt=""
        />
        {elem.popular ? (
          <p className="bg-[#F6C768] absolute top-2 left-4 p-1 sm:p-2 text-black text-xs sm:text-sm font-semibold rounded-xl ">
            Popular
          </p>
        ) : null}
      </div>

      <div className="flex justify-between items-center text-[#FEF7EE] mt-2 px-2">
        <p className="bold text-sm sm:text-base md:text-xl">{elem.name}</p>
        <p className="font-bold text-xs sm:text-sm md:text-lg text-black rounded-lg p-1 bg-[#BEE3CC]">
          {elem.price}
        </p>
      </div>
      <div className="flex justify-between items-center gap-1 px-2">
        {elem.rating ? (
          <>
            {" "}
            <div className="flex justify-start items-center">
              <p className="text-[#FEF7EE] flex text-xs sm:text-sm md:text-base">
                <img src={Star_file} alt="" className="w-4 h-4" /> {elem.rating}
              </p>
              <p className="text-[#4D5562] font-semibold text-xs sm:text-sm">
                ({elem.votes} votes)
              </p>{" "}
            </div>
            <div>
              {!elem.available ? (
                <p className="text-[#ED735D] font-semibold text-xs sm:text-sm md:text-lg">
                  Sold Out
                </p>
              ) : null}
            </div>{" "}
          </>
        ) : (
          <p className="text-[#4D5562] font-semibold flex justify-start gap-1 items-center text-xs sm:text-sm">
            <img src={Star} alt="" className="w-4 h-4" /> No ratings
          </p>
        )}
      </div>
    </div>
  );
}

export default Card;
