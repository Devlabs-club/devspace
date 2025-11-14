"use client";

import { useState } from "react";
import {
  Qwitcher_Grypen,
  Bebas_Neue,
  Righteous,
  Bangers,
  Monoton,
  Bungee_Shade,
  Russo_One,
  Black_Ops_One,
  Permanent_Marker,
  Pacifico,
  Lobster,
} from "next/font/google";

const qwitcherGrypen = Qwitcher_Grypen({
  variable: "--font-qwitcher-grypen",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
});

const righteous = Righteous({
  weight: "400",
  subsets: ["latin"],
});

const bangers = Bangers({
  weight: "400",
  subsets: ["latin"],
});

const monoton = Monoton({
  weight: "400",
  subsets: ["latin"],
});

const bungeeShade = Bungee_Shade({
  weight: "400",
  subsets: ["latin"],
});

const russoOne = Russo_One({
  weight: "400",
  subsets: ["latin"],
});

const blackOpsOne = Black_Ops_One({
  weight: "400",
  subsets: ["latin"],
});

const permanentMarker = Permanent_Marker({
  weight: "400",
  subsets: ["latin"],
});

const pacifico = Pacifico({
  weight: "400",
  subsets: ["latin"],
});

const lobster = Lobster({
  weight: "400",
  subsets: ["latin"],
});

// Create cards data with unique IDs, sizes, and random fonts
const cards = [
  {
    id: 1,
    title: "Obtique",
    image: "/wheel/1.png",
    size: "tall",
    font: qwitcherGrypen.className, // Signature freestyle font
  },
  {
    id: 2,
    title: "Roomify",
    image: "/wheel/2.png",
    size: "medium",
    font: bebasNeue.className,
  },
  {
    id: 3,
    title: "Clozyt",
    image: "/wheel/3.jpg",
    size: "tall",
    font: bangers.className,
  },
  {
    id: 4,
    title: "Solaire",
    image: "/wheel/4.jpg",
    size: "medium",
    font: russoOne.className,
  },
  {
    id: 5,
    title: "Blossom",
    image: "/wheel/5.jpg",
    size: "small",
    font: pacifico.className,
  },
  {
    id: 6,
    title: "Kampai",
    image: "/wheel/6.jpg",
    size: "large",
    font: righteous.className,
  },
  {
    id: 7,
    title: "Thrive",
    image: "/wheel/7.jpg",
    size: "medium",
    font: permanentMarker.className,
  },
  {
    id: 8,
    title: "Beer Box",
    image: "/wheel/8.jpg",
    size: "small",
    font: lobster.className,
  },
  {
    id: 9,
    title: "Moozy",
    image: "/wheel/9.jpg",
    size: "tall",
    font: blackOpsOne.className,
  },
  {
    id: 10,
    title: "Happtly",
    image: "/wheel/10.jpg",
    size: "medium",
    font: monoton.className,
  },
  {
    id: 11,
    title: "Glow Up",
    image: "/wheel/11.jpg",
    size: "small",
    font: qwitcherGrypen.className, // Another signature style
  },
  {
    id: 12,
    title: "Solaire",
    image: "/wheel/12.jpg",
    size: "large",
    font: bungeeShade.className,
  },
];

// Divide cards into 2 columns
const column1Cards = [
  cards[0],
  cards[1],
  cards[2],
  cards[3],
  cards[4],
  cards[5],
];
const column2Cards = [
  cards[6],
  cards[7],
  cards[8],
  cards[9],
  cards[10],
  cards[11],
];

// Define height classes for different sizes (responsive)
const sizeClasses = {
  small: "h-48 md:h-64",
  medium: "h-56 md:h-80",
  tall: "h-64 md:h-96",
  large: "h-72 md:h-[32rem]",
};

interface CardProps {
  card: (typeof cards)[0];
  hoveredCard: number | null;
  setHoveredCard: (id: number | null) => void;
}

const Card = ({ card, hoveredCard, setHoveredCard }: CardProps) => (
  <div
    className={`
      ${sizeClasses[card.size as keyof typeof sizeClasses]}
      relative overflow-hidden
      border-dashed border-white/50 border
      transform transition-all duration-500 ease-out
       cursor-pointer
      group
      mb-0
      w-full md:w-auto md:snap-none snap-start
    `}
    onMouseEnter={() => setHoveredCard(card.id)}
    onMouseLeave={() => setHoveredCard(null)}
  >
    {/* Background Image */}
    <div className="absolute inset-0 w-full h-full">
      <img
        src={card.image}
        alt={card.title}
        className={`
          w-full h-full object-cover
          transition-all duration-700 ease-out
         `}
      />
    </div>

    {/* Orange Tint Overlay */}
    <div className="absolute inset-0 bg-orange-400/40 mix-blend-multiply" />

    {/* Vignette Effect */}
    <div className="absolute inset-0 bg-linear-to-t from-black/90 via-transparent to-black/20" />
  </div>
);

export default function Carousel() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [hoveredColumn, setHoveredColumn] = useState<number | null>(null);

  return (
    <div className="w-full max-w-full p-0 h-screen md:overflow-hidden overflow-x-auto overflow-y-hidden">
      {/* Mobile: Two-row horizontal grid with snap scrolling */}
      <div className="md:hidden h-full grid grid-rows-2 grid-flow-col auto-cols-[75%] gap-3 pr-4 snap-x snap-mandatory">
        {[...cards, ...cards].map((card, idx) => (
          <div key={`m-${card.id}-${idx}`} className="w-full">
            <Card
              card={card}
              hoveredCard={hoveredCard}
              setHoveredCard={setHoveredCard}
            />
          </div>
        ))}
      </div>

      {/* Desktop: Two auto-scrolling columns */}
      <div className="hidden md:flex h-full gap-0">
        {/* Column 1 - Scroll Down */}
        <div
          className="flex-1 h-full overflow-hidden relative"
          onMouseEnter={() => setHoveredColumn(1)}
          onMouseLeave={() => setHoveredColumn(null)}
        >
          <div
            className={`flex flex-col ${
              hoveredColumn === 1 ? "" : "animate-scroll-down"
            }`}
            style={{ animationDuration: "40s" }}
          >
            {[...column1Cards, ...column1Cards, ...column1Cards].map(
              (card, idx) => (
                <Card
                  key={`col1-${card.id}-${idx}`}
                  card={card}
                  hoveredCard={hoveredCard}
                  setHoveredCard={setHoveredCard}
                />
              )
            )}
          </div>
        </div>

        {/* Column 2 - Scroll Up */}
        <div
          className="flex-1 h-full overflow-hidden relative"
          onMouseEnter={() => setHoveredColumn(2)}
          onMouseLeave={() => setHoveredColumn(null)}
        >
          <div
            className={`flex flex-col ${
              hoveredColumn === 2 ? "" : "animate-scroll-up"
            }`}
            style={{ animationDuration: "35s" }}
          >
            {[...column2Cards, ...column2Cards, ...column2Cards].map(
              (card, idx) => (
                <Card
                  key={`col2-${card.id}-${idx}`}
                  card={card}
                  hoveredCard={hoveredCard}
                  setHoveredCard={setHoveredCard}
                />
              )
            )}
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes scroll-down {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-33.333%);
          }
        }

        @keyframes scroll-up {
          0% {
            transform: translateY(-33.333%);
          }
          100% {
            transform: translateY(0);
          }
        }

        .animate-scroll-down {
          animation: scroll-down linear infinite;
        }

        .animate-scroll-up {
          animation: scroll-up linear infinite;
        }
      `}</style>
    </div>
  );
}
