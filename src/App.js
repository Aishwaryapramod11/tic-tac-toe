import React, { useState } from "react";

import "./App.css";

function App() {

  const [board, setBoard] =
    useState(Array(9).fill(""));

  const [isXTurn, setIsXTurn] =
    useState(true);

  const [winner, setWinner] =
    useState(null);

  const [isDraw, setIsDraw] =
    useState(false);

  const [winningCells, setWinningCells] =
    useState([]);


  const winningPatterns = [

    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]
  ];


  function checkWinner(updatedBoard){

    for(let pattern of winningPatterns){

      const [a,b,c] = pattern;

      if(
        updatedBoard[a] &&
        updatedBoard[a] === updatedBoard[b] &&
        updatedBoard[a] === updatedBoard[c]
      ){

        setWinningCells(pattern);

        return updatedBoard[a];
      }
    }

    return null;
  }


  function handleClick(index){

    if(board[index] || winner){
      return;
    }

    const updatedBoard = [...board];

    updatedBoard[index] =
      isXTurn ? "X" : "O";

    setBoard(updatedBoard);

    const gameWinner =
      checkWinner(updatedBoard);

    if(gameWinner){

      setWinner(gameWinner);

    }else if(
      updatedBoard.every(cell => cell !== "")
    ){

      setIsDraw(true);

    }else{

      setIsXTurn(!isXTurn);
    }
  }


  function restartGame(){

    setBoard(Array(9).fill(""));

    setWinner(null);

    setWinningCells([]);

    setIsDraw(false);

    setIsXTurn(true);
  }


  return (

    <div className={
      isDraw
      ? "container draw"
      : "container"
    }>

      <h1>Tic Tac Toe</h1>

      <h2>

        {
          winner
          ? `Winner: ${winner}`
          : isDraw
          ? "Match Draw!"
          : `Turn: ${isXTurn ? "X" : "O"}`
        }

      </h2>


      <div className="board">

        {board.map((cell, index) => (

          <button
            key={index}

            className={
              winningCells.includes(index)
              ? "cell winner-cell"
              : "cell"
            }

            onClick={() =>
              handleClick(index)
            }
          >

            {cell}

          </button>

        ))}

      </div>


      <button
        className="restart-btn"

        onClick={restartGame}
      >
        Restart Game
      </button>

    </div>
  );
}

export default App;