// src/App.jsx
import React, { useState, useEffect, useCallback } from 'react';
import GameBoard from './components/GameBoard';
import ModeModal from './components/ModeModal';
import { useTheme } from './context/ThemeContext';

// --- Game Constants ---
const WINNING_CONDITIONS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
];
const INITIAL_BOARD = ['', '', '', '', '', '', '', '', ''];
const INITIAL_STATUS = 'Select a game mode to start.';

// --- Utility Functions (Game Logic) ---

const checkWin = (board, player) => {
    return WINNING_CONDITIONS.some(condition => {
        return condition.every(index => board[index] === player);
    });
};

const findOpenSpots = (board) => {
    return board.map((val, index) => val === '' ? index : null).filter(val => val !== null);
};

const checkImmediateOpponentWin = (board, opponent) => {
    const openSpots = findOpenSpots(board);
    for (const j of openSpots) {
        const counterBoard = [...board];
        counterBoard[j] = opponent;
        if (checkWin(counterBoard, opponent)) {
            return true;
        }
    }
    return false;
};

// --- Bot AI Logic ---

const findWinningMove = (board, player, movesHistory) => {
    const opponent = player === 'X' ? 'O' : 'X';
    const openSpots = findOpenSpots(board);

    for (const i of openSpots) {
        // 1. Test placement
        const testBoard = [...board];
        testBoard[i] = player;

        // 2. Test deletion rule
        let tempHistory = [...movesHistory, { index: i, player: player }];

        if (tempHistory.filter(m => m.player === player).length > 3) {
            const oldestMove = tempHistory.find(m => m.player === player);
            testBoard[oldestMove.index] = '';
        }

        // 3. Check for win
        if (checkWin(testBoard, player)) {
             // 4. Ensure this winning move doesn't immediately set up the opponent for a win
            if (!checkImmediateOpponentWin(testBoard, opponent)) {
                return i;
            }
        }
    }
    return null;
};

const botMoveLogic = (board, movesHistory) => {
    // 1. Prioritize: Win for 'O'
    let move = findWinningMove(board, 'O', movesHistory);
    
    // 2. Next: Block 'X' win
    if (move === null) {
        move = findWinningMove(board, 'X', movesHistory);
    }
    
    // 3. Fallback: Random open spot
    if (move === null) {
        const openSpots = findOpenSpots(board);
        if (openSpots.length > 0) {
            move = openSpots[Math.floor(Math.random() * openSpots.length)];
        }
    }
    
    return move;
};


// --- React Component ---

function App() {
    const [board, setBoard] = useState(INITIAL_BOARD);
    const [currentPlayer, setCurrentPlayer] = useState('X');
    const [isGameActive, setIsGameActive] = useState(false);
    const [status, setStatus] = useState(INITIAL_STATUS);
    const [movesHistory, setMovesHistory] = useState([]);
    const [gameMode, setGameMode] = useState(null);
    const { theme, toggleTheme } = useTheme();

    // Placeholder for future Supabase Online Logic
    const handleHostGame = () => {
        setStatus("Online feature not yet enabled. Select local mode.");
    };

    // Determines which piece will be removed next for the current player
    const nextRemovableIndex = movesHistory.find(move => move.player === (currentPlayer === 'X' ? 'O' : 'X'))?.index || null;

    /**
     * Resets the board state. If fullReset is true, resets the gameMode to open the modal.
     */
    const resetGame = useCallback((fullReset = false) => {
        setBoard(INITIAL_BOARD);
        setCurrentPlayer('X');
        setMovesHistory([]);
        
        if (fullReset) {
            setGameMode(null);
            setIsGameActive(false); 
            setStatus(INITIAL_STATUS);
        } else if (gameMode) {
             // Soft reset: stay in the current mode and start the match
            setIsGameActive(true);
            setStatus(`It's Player X's turn.`);
        }
    }, [gameMode]);

    const startGame = (mode) => {
        setGameMode(mode);
        setIsGameActive(true);
        // Default to X's turn, which triggers botMove on O's turn in useEffect
        setCurrentPlayer('X'); 
        setStatus(`It's Player X's turn.`);
    };

    const handleCellClick = useCallback((index) => {
        if (!isGameActive || board[index] !== '') {
            return;
        }

        // Only runs for local PvP and Bot modes
        if (gameMode === 'PVP_ONLINE') {
            // Placeholder: Call Supabase update here
            return;
        }

        let newBoard = [...board];
        let newHistory = [...movesHistory];
        
        // 1. Place the piece
        newBoard[index] = currentPlayer;
        newHistory.push({ index, player: currentPlayer });

        // 2. Apply the "Move-and-Delete" rule
        if (newHistory.filter(move => move.player === currentPlayer).length > 3) {
            const oldestMove = newHistory.find(move => move.player === currentPlayer);
            if (oldestMove) {
                newBoard[oldestMove.index] = '';
                newHistory = newHistory.filter(move => move !== oldestMove);
            }
        }
        
        setBoard(newBoard);
        setMovesHistory(newHistory);

        // 3. Check for Win (use the new board state)
        if (checkWin(newBoard, currentPlayer)) {
            setStatus(`Player ${currentPlayer} Wins!`);
            setIsGameActive(false);
            return;
        }

        // 4. Switch Player
        const nextPlayer = currentPlayer === 'X' ? 'O' : 'X';
        setCurrentPlayer(nextPlayer);
        setStatus(`It's Player ${nextPlayer}'s turn.`);

    }, [isGameActive, board, currentPlayer, movesHistory, gameMode]);

    // --- Bot Turn Effect ---
    useEffect(() => {
        if (isGameActive && gameMode === 'PVC' && currentPlayer === 'O') {
            const botMoveIndex = botMoveLogic(board, movesHistory);
            
            // Wait briefly before making the move for better UX
            if (botMoveIndex !== null) {
                const timer = setTimeout(() => {
                    handleCellClick(botMoveIndex);
                }, 700);
                return () => clearTimeout(timer);
            }
        }
    }, [isGameActive, gameMode, currentPlayer, board, movesHistory, handleCellClick]);


    return (
        <div className="container">
            <h1>Infinite Tic-Tac-Toe</h1>
            
            <div className="status-message">{status}</div>
            
            <GameBoard 
                board={board} 
                handleCellClick={handleCellClick}
                nextRemovableIndex={nextRemovableIndex}
            />

            <div className="controls">
                <button 
                    className="reset-button" 
                    // Soft reset: restarts match in the same mode
                    onClick={() => resetGame(false)} 
                >
                    New Game
                </button>
                <button 
                    className="theme-toggle-button"
                    onClick={toggleTheme}
                    title="Toggle Dark/Light Mode"
                >
                    {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
                </button>
            </div>
            
            {/* Show Change Mode button if a mode is active */}
            {gameMode && (
                 <button 
                    className="reset-button" 
                    style={{marginTop: '15px'}}
                    // Full reset: goes back to mode selection
                    onClick={() => resetGame(true)} 
                >
                    Change Mode
                </button>
            )}

            {/* Mode Modal is only shown when the game is inactive and no mode is set */}
            {!isGameActive && gameMode === null && (
                <ModeModal 
                    onSelectMode={(mode) => mode === 'PVP_ONLINE' ? handleHostGame() : startGame(mode)} 
                />
            )}
        </div>
    );
}

export default App;