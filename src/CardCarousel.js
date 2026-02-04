import { useState } from "react";
import cards from "./cards"; // import the card data

export default function CardCarousel() {
  const [index, setIndex] = useState(0);

  const prevCard = () => {
    setIndex((index - 1 + cards.length) % cards.length);
  };

  const nextCard = () => {
    setIndex((index + 1) % cards.length);
  };

  const card = cards[index];

  return (
    <div className="bg-gray-900 min-h-screen flex items-center justify-center p-6">
      <div className="flex items-center space-x-4">

        {/* Left Button */}
        <button
          onClick={prevCard}
          className="bg-gray-700 text-white p-3 rounded-full hover:bg-gray-600"
        >
          ◀
        </button>

        {/* Card */}
        <div className="w-full max-w-xl px-8 py-6 bg-gray-800 rounded-lg shadow-md transition-all duration-300">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">{card.date}</span>
            <span className="px-3 py-1 text-sm font-bold text-white bg-gray-600 rounded">{card.tag}</span>
          </div>

          <div className="mt-2">
            <h2 className="text-xl font-bold text-white">{card.title}</h2>
            <p className="mt-2 text-gray-300">{card.text}</p>
          </div>

          <div className="flex items-center justify-between mt-4">
            <span className="text-blue-400 cursor-pointer">Read more</span>
            <div className="flex items-center">
              <img className="w-10 h-10 rounded-full mx-4" src={card.avatar} alt={card.author} />
              <span className="font-bold text-gray-200">{card.author}</span>
            </div>
          </div>
        </div>

        {/* Right Button */}
        <button
          onClick={nextCard}
          className="bg-gray-700 text-white p-3 rounded-full hover:bg-gray-600"
        >
          ▶
        </button>

      </div>
    </div>
  );
}
