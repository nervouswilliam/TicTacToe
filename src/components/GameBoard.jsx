// src/components/GameBoard.jsx
import React from 'react';

const GameBoard = ({ board, handleCellClick, nextRemovableIndex }) => {
    return (
        <div id="game-board" className="board">
            {board.map((cellValue, index) => {
                const isOccupied = cellValue !== '';
                const isRemovable = nextRemovableIndex === index;

                const cellClasses = [
                    'cell',
                    isOccupied ? 'occupied' : '',
                    cellValue ? `player-${cellValue}` : '',
                    isRemovable ? 'removable' : ''
                ].join(' ');

                return (
                    <div
                        key={index}
                        className={cellClasses}
                        onClick={() => handleCellClick(index)}
                    >
                        {cellValue}
                    </div>
                );
            })}
        </div>
    );
};

export default GameBoard;