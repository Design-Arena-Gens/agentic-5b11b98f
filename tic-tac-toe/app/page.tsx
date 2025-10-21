'use client';

import { useState } from 'react';

type Player = 'X' | 'O' | null;

export default function Home() {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState<Player | 'Draw' | null>(null);

  const calculateWinner = (squares: Player[]): Player | null => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (const [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const handleClick = (index: number) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);

    const gameWinner = calculateWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
    } else if (newBoard.every((square) => square !== null)) {
      setWinner('Draw');
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
  };

  const renderSquare = (index: number) => {
    return (
      <button
        onClick={() => handleClick(index)}
        className="w-24 h-24 bg-white border-4 border-gray-800 text-5xl font-bold hover:bg-gray-100 transition-colors disabled:cursor-not-allowed"
        disabled={!!board[index] || !!winner}
      >
        {board[index]}
      </button>
    );
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 p-8">
      <div className="bg-white rounded-2xl shadow-2xl p-8">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          Tic Tac Toe
        </h1>

        <div className="mb-6 text-center">
          {winner ? (
            <div className="text-2xl font-bold text-gray-800">
              {winner === 'Draw' ? "It's a Draw!" : `Winner: ${winner}!`}
            </div>
          ) : (
            <div className="text-2xl font-semibold text-gray-700">
              Next Player: {isXNext ? 'X' : 'O'}
            </div>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2 mb-6">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((index) => renderSquare(index))}
        </div>

        <button
          onClick={resetGame}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-3 px-6 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all"
        >
          Reset Game
        </button>
      </div>
    </main>
  );
}
