// TicTacToe.jsx
import React, { useState } from 'react';
import './TicTacToe.css';
import circle_icon from '../Assets/circle.png';
import cross_icon from '../Assets/cross.png';

export const TicTacToe = () => {
  const [data, setData] = useState(Array(9).fill(null));
  const [count, setCount] = useState(0);
  const [lock, setLock] = useState(false);
  const [winner, setWinner] = useState(null);


const toggle = (index) => {
  if (lock || data[index]) return;

  const newData = [...data];
  newData[index] = count % 2 === 0 ? 'x' : 'o';
  setData(newData);
  setCount(count+1);

  const result = checkWin(newData);
  if (result) {
    setWinner(result);
    setLock(true);
  }
};


const checkWin = (currentData) => {
  const winningCombos = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  for (let [a,b,c] of winningCombos) {
    if (currentData[a] && currentData[a] === currentData[b] && currentData[a] === currentData[c]) {
      return currentData[a];
    }
  }

  return currentData.every(cell => cell !== null) ? 'draw' : null;
};



  const resetGame = () => {
    setData(Array(9).fill(null));
    setCount(0);
    setLock(false);
    setWinner(null);
  };

  return (
    <div className='container'>
      <h1 className="title">
        {winner
          ? winner === 'draw'
            ? 'Draw!'
            : `Congratulations: ${winner === 'x' ? '❌' : '⭕'} is winner`
          : ' My Tic Tac Toe  React'}
      </h1>

      <div className="board">
        {data.map((value, i) => (
          <div key={i} className="boxes" onClick={() => toggle(i)}>
            {value === 'x' && <img src={cross_icon} alt="X" />}
            {value === 'o' && <img src={circle_icon} alt="O" />}
          </div>
        ))}
      </div>

      <button type='button
      ' className="reset" onClick={resetGame}>Reset</button>
    </div>
  );
};
