import { useEffect, useRef, useState } from "react";
import "./App.css";
import Card from "./components/Card";
import initialCards from "./data/Cards";

const suffleCards = (cards) => {
  const suffled = [...cards];

  for (let i = suffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [suffled[i], suffled[j]] = [suffled[j], suffled[i]];
  }

  return suffled;
};

function App() {
  const [flippedCards, setFlippedCards] = useState([]);
  const [cards, setCards] = useState(() => suffleCards(initialCards));
  const [cheking, setCheking] = useState(false);
  const [moves, setMoves] = useState(0);

  const timeoutRef = useRef(null); // for storing the timeOut ID

  const allMatched = cards.every((card) => card.matched);

  const handleCardClicked = (card) => {
    const alreadyFlipped = flippedCards.some(
      (alreadyFilppedCard) => alreadyFilppedCard.id === card.id,
    );
    if (cheking || alreadyFlipped || card.matched) {
      return;
    }
    setFlippedCards((prev) => [...prev, card]);

    console.log("stored Card in an Array : ", flippedCards);

    console.log("Card got Clicked : ", card);
  };

  useEffect(() => {
    if (flippedCards.length === 2) {
      setCheking(true);
      setMoves((prev) => prev + 1);
      if (flippedCards[0].value === flippedCards[1].value) {
        setCards((prev) =>
          prev.map((c) => {
            if (c.id === flippedCards[0].id || c.id === flippedCards[1].id) {
              return {
                ...c,
                matched: true,
              };
            }

            return c;
          }),
        );
        console.log("cards got matched");
        setFlippedCards([]);

        setCheking(false);
      } else {
        console.log(" Not a Match  ");
        timeoutRef.current = setTimeout(() => {
          // the timeout ID is stored inside timeoutRef.current
          setFlippedCards([]);
          setCheking(false);
        }, 1000);
      }
      console.log("2 Card got Clicked : ");
    }
  }, [flippedCards]);

  const handleReset = () => {
    clearTimeout(timeoutRef.current);
    setFlippedCards([]);
    setCards(suffleCards(initialCards));
    setCheking(false);
    setMoves(0);
  };

  return (
    <>
      <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center">
        <h1 className="text-2xl font-semibold m-1">MEMORY CARD GAME</h1>
        <p className="text-2xl font-semibold m-2">Moves : {moves}</p>
        {allMatched && (
          <p className="text-2xl font-semibold m-2">You Won! 🎉</p>
        )}
        <div className="grid grid-cols-4 gap-4 ">
          {cards.map((card) => {
            const isFlipped = flippedCards.some(
              (flippedCard) => flippedCard.id === card.id,
            );
            const isVisible = isFlipped || card.matched;
            return (
              <Card
                key={card.id}
                card={card}
                onCardClicked={handleCardClicked}
                isVisible={isVisible}
              />
            );
          })}
        </div>
        <button
          onClick={handleReset}
          className="bg-blue-700 px-4 py-2 rounded-lg mt-4"
        >
          Reset Game
        </button>
      </div>
    </>
  );
}

export default App;
