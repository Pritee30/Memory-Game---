import React from "react";

const Card = ({ card, onCardClicked, isVisible }) => {
  const handleClick = () => {
    console.log(card);
    onCardClicked(card);
  };
  return (
    <>
      <div
        className="w-24 h-24 bg-white text-black rounded-xl shadow-md flex items-center justify-center text-5xl cursor-pointer"
        onClick={handleClick}
      >
        {isVisible ? card.value : "?"}
      </div>
    </>
  );
};

export default Card;
