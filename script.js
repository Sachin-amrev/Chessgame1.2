/**
 * Master Chess - Main Script
 * Handles UI, Board Rendering, Game Logic, and AI.
 */

// --- Constants & Assets ---
const PIECES = {
    w: {
        k: '<svg viewBox="0 0 45 45"><g fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5" stroke-linejoin="miter"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="#fff" stroke-linecap="butt"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-2.5-7.5-12-10.5-16-4-3 6 6 10.5 6 10.5v7" fill="#fff"/><path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0"/></g></svg>',
        q: '<svg viewBox="0 0 45 45"><g fill="#fff" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0M24.5 7.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0M41 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0M10.5 19.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0M38.5 19.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-13.5V25L7 14l2 12"/><path d="M9 26c0 2 1.5 2 2.5 4 1 2.5 1 4.5 1 4.5s0 1 10.5 1 10.5-1 10.5-1 0-2 1-4.5 2.5-2 2.5-4-8.5-1.5-27 0"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0"/></g></svg>',
        r: '<svg viewBox="0 0 45 45"><g fill="#fff" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3M12 36v-4h21v4H12M11 14V9h4v2h5V9h5v2h5V9h4v5" stroke-linecap="butt"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5c0 2.857-2.214 5-5 5H19c-2.786 0-5-2.143-5-5V17M31 29.5l1.5 2.5h-20l1.5-2.5M11 14h23" fill="#fff" stroke-linejoin="miter"/></g></svg>',
        b: '<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 36c3.39-.97 9.11-1.45 13.5-1.45 4.39 0 10.11.48 13.5 1.45" fill="#fff"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2" fill="#fff"/><path d="M25 8a2.5 2.5 1 1 1-5 0 2.5 2.5 1 0 1 5 0"/></g></svg>', // Fixed syntax
        n: '<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="#fff"/><path d="M24 18c.38 2.32-4.68 1.97-5 4 4.01-.67-1 .13-1.01 4 " fill="#fff"/><path d="M9.5 25.5A23 23 0 0 0 15 29l5 4h5c.27 0-1.74-2.48-1.5-3.5.39-1.63 2.03-3.4 2.5-6.5h-3c-1.65 0-6 .5-4.5 5 z" fill="#fff"/><path d="M15 15.5c-4.5 1.5-8.5 7-10 10"/><path d="M11 14c2-4.5 7-8.5 10-10 6.5 0 11.5 3.5 12.5 7.5 .5 2-1 9-8 10 -4 1-8-3-10-2.5 -.5.5-1 3.5-3 5.5"/></g></svg>',
        p: '<svg viewBox="0 0 45 45"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#fff" stroke="#000" stroke-width="1.5" stroke-linecap="round" /></svg>'
    },
    b: {
        k: '<svg viewBox="0 0 45 45"><g fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5" stroke-linejoin="miter"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="#000" stroke-linecap="butt"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-2.5-7.5-12-10.5-16-4-3 6 6 10.5 6 10.5v7" fill="#000"/><path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" stroke="#fff"/></g></svg>',
        q: '<svg viewBox="0 0 45 45"><g fill="#000" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0M24.5 7.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0M41 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0M10.5 19.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0M38.5 19.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-13.5V25L7 14l2 12" stroke="#fff"/><path d="M9 26c0 2 1.5 2 2.5 4 1 2.5 1 4.5 1 4.5s0 1 10.5 1 10.5-1 10.5-1 0-2 1-4.5 2.5-2 2.5-4-8.5-1.5-27 0" stroke="#fff"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" stroke="#fff"/></g></svg>',
        r: '<svg viewBox="0 0 45 45"><g fill="#000" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3M12 36v-4h21v4H12M11 14V9h4v2h5V9h5v2h5V9h4v5" stroke-linecap="butt" stroke="#fff"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5c0 2.857-2.214 5-5 5H19c-2.786 0-5-2.143-5-5V17M31 29.5l1.5 2.5h-20l1.5-2.5M11 14h23" stroke="#fff" stroke-linejoin="miter"/></g></svg>',
        b: '<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 36c3.39-.97 9.11-1.45 13.5-1.45 4.39 0 10.11.48 13.5 1.45" fill="#000" stroke="#fff"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2" fill="#000" stroke="#fff"/><path d="M25 8a2.5 2.5 1 1 1-5 0 2.5 2.5 1 0 1 5 0" fill="#000" stroke="#fff"/></g></svg>',
        n: '<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="#000" stroke="#fff"/><path d="M24 18c.38 2.32-4.68 1.97-5 4 4.01-.67-1 .13-1.01 4 " fill="#000" stroke="#fff"/><path d="M9.5 25.5A23 23 0 0 0 15 29l5 4h5c.27 0-1.74-2.48-1.5-3.5.39-1.63 2.03-3.4 2.5-6.5h-3c-1.65 0-6 .5-4.5 5 z" fill="#000" stroke="#fff"/><path d="M15 15.5c-4.5 1.5-8.5 7-10 10" stroke="#fff"/><path d="M11 14c2-4.5 7-8.5 10-10 6.5 0 11.5 3.5 12.5 7.5 .5 2-1 9-8 10 -4 1-8-3-10-2.5 -.5.5-1 3.5-3 5.5" stroke="#fff"/></g></svg>',
        p: '<svg viewBox="0 0 45 45"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#000" stroke="#fff" stroke-width="1.5" stroke-linecap="round" /></svg>'
    }
};

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

// --- Game State ---
let gameState = {
    board: [],
    turn: 'w',
    castling: { w: { k: true, q: true }, b: { k: true, q: true } },
    enPassant: null, // target square {r, c} or null (where pawn moved 2 squares)
    moves: [], // { from: {r,c}, to: {r,c}, piece: obj, captured: obj, flags: 'p'|'k'|'q' }
    gameOver: false,
    selectedSquare: null,
    legalMoves: [], // List of moves for the selected piece
    mode: 'hvc',
    difficulty: 'intermediate',
    timers: { w: 600, b: 600 },
    timerInterval: null,
    playerName: 'Player'
};

// --- Initialization ---

function initGame() {
    initBoard();
    updateStatus();
    renderBoard();
    // Do NOT start timer immediately if we are just initializing board logic
    // But for "New Game" button, we might want to?
    // Let's rely on startGame for the very first time.

    // If name is set, update label
    if (gameState.playerName) {
        document.getElementById('player-label-white').innerText = gameState.playerName;
    }
}

function initBoard() {
    // Standard setup
    gameState.board = Array(8).fill(null).map(() => Array(8).fill(null));
    const setupRow = (row, color, pieces) => {
        pieces.split('').forEach((type, col) => {
            gameState.board[row][col] = { type, color };
        });
    };

    setupRow(0, 'b', 'rnbqkbnr');
    setupRow(1, 'b', 'pppppppp');
    setupRow(6, 'w', 'pppppppp');
    setupRow(7, 'w', 'rnbqkbnr');

    gameState.turn = 'w';
    gameState.castling = { w: { k: true, q: true }, b: { k: true, q: true } };
    gameState.enPassant = null;
    gameState.gameOver = false;
    gameState.moves = [];
    document.getElementById('move-history').innerHTML = '';
}

function renderBoard() {
    const boardEl = document.getElementById('chessboard');
    boardEl.innerHTML = '';

    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            const isWhiteSquare = (r + c) % 2 === 0;
            const squareEl = document.createElement('div');

            squareEl.className = `square ${isWhiteSquare ? 'white' : 'black'}`;
            squareEl.dataset.r = r;
            squareEl.dataset.c = c;

            const piece = gameState.board[r][c];
            if (piece) {
                const pieceEl = document.createElement('div');
                pieceEl.className = 'piece';
                pieceEl.innerHTML = PIECES[piece.color][piece.type];
                squareEl.appendChild(pieceEl);
            }

            if (c === 0) {
                const coord = document.createElement('span');
                coord.className = 'coordinate coord-rank';
                coord.innerText = 8 - r;
                squareEl.appendChild(coord);
            }
            if (r === 7) {
                const coord = document.createElement('span');
                coord.className = 'coordinate coord-file';
                coord.innerText = FILES[c];
                squareEl.appendChild(coord);
            }
            boardEl.appendChild(squareEl);
        }
    }
}

// --- Logic: Move Generation & Validation ---

function getLegalMoves(r, c) {
    const piece = gameState.board[r][c];
    if (!piece) return [];

    let moves = [];

    // 1. Pseudo-legal moves
    const pseudoMoves = [];

    if (piece.type === 'p') getPawnMoves(r, c, piece.color, pseudoMoves);
    if (piece.type === 'n') getKnightMoves(r, c, piece.color, pseudoMoves);
    if (piece.type === 'b') getSlidingMoves(r, c, piece.color, [[1, 1], [1, -1], [-1, 1], [-1, -1]], pseudoMoves);
    if (piece.type === 'r') getSlidingMoves(r, c, piece.color, [[1, 0], [-1, 0], [0, 1], [0, -1]], pseudoMoves);
    if (piece.type === 'q') getSlidingMoves(r, c, piece.color, [[1, 1], [1, -1], [-1, 1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]], pseudoMoves);
    if (piece.type === 'k') getKingMoves(r, c, piece.color, pseudoMoves);

    // 2. Filter illegal moves (King in check)
    // For each move, simulate it, check if our King is attacked.
    moves = pseudoMoves.filter(m => {
        // Clone state lightly
        const savedBoardMove = simulateMove(m);
        const inCheck = isInCheck(piece.color);
        undoSimulatedMove(m, savedBoardMove);
        return !inCheck;
    });

    return moves;
}

function isInside(r, c) {
    return r >= 0 && r < 8 && c >= 0 && c < 8;
}

function getPawnMoves(r, c, color, moves) {
    const forward = color === 'w' ? -1 : 1;
    const startRow = color === 'w' ? 6 : 1;

    // Move Forward 1
    if (isInside(r + forward, c) && !gameState.board[r + forward][c]) {
        moves.push({ from: { r, c }, to: { r: r + forward, c: c } });

        // Move Forward 2
        if (r === startRow && isInside(r + forward * 2, c) && !gameState.board[r + forward * 2][c] && !gameState.board[r + forward][c]) {
            moves.push({ from: { r, c }, to: { r: r + forward * 2, c: c }, flags: 'double' });
        }
    }

    // Capture
    [[forward, 1], [forward, -1]].forEach(([dr, dc]) => {
        const tr = r + dr, tc = c + dc;
        if (isInside(tr, tc)) {
            const target = gameState.board[tr][tc];
            if (target && target.color !== color) {
                moves.push({ from: { r, c }, to: { r: tr, c: tc }, capture: target });
            }
            // En Passant
            if (!target && gameState.enPassant && gameState.enPassant.r === tr && gameState.enPassant.c === tc) {
                moves.push({ from: { r, c }, to: { r: tr, c: tc }, flags: 'en-passant' });
            }
        }
    });
}

function getKnightMoves(r, c, color, moves) {
    const jumps = [[2, 1], [2, -1], [-2, 1], [-2, -1], [1, 2], [1, -2], [-1, 2], [-1, -2]];
    jumps.forEach(([dr, dc]) => {
        const tr = r + dr, tc = c + dc;
        if (isInside(tr, tc)) {
            const target = gameState.board[tr][tc];
            if (!target || target.color !== color) {
                moves.push({ from: { r, c }, to: { r: tr, c: tc }, capture: target });
            }
        }
    });
}

function getSlidingMoves(r, c, color, dirs, moves) {
    dirs.forEach(([dr, dc]) => {
        for (let i = 1; i < 8; i++) {
            const tr = r + dr * i, tc = c + dc * i;
            if (!isInside(tr, tc)) break;
            const target = gameState.board[tr][tc];
            if (!target) {
                moves.push({ from: { r, c }, to: { r: tr, c: tc } });
            } else {
                if (target.color !== color) {
                    moves.push({ from: { r, c }, to: { r: tr, c: tc }, capture: target });
                }
                break; // Blocked
            }
        }
    });
}

function getKingMoves(r, c, color, moves) {
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
    dirs.forEach(([dr, dc]) => {
        const tr = r + dr, tc = c + dc;
        if (isInside(tr, tc)) {
            const target = gameState.board[tr][tc];
            if (!target || target.color !== color) {
                moves.push({ from: { r, c }, to: { r: tr, c: tc }, capture: target });
            }
        }
    });

    // Castling
    if (!gameState.gameOver && !isInCheck(color)) {
        const rights = gameState.castling[color];
        const row = color === 'w' ? 7 : 0;

        // Kingside
        if (rights.k && !gameState.board[row][5] && !gameState.board[row][6]) {
            if (!isSquareAttacked(row, 5, color) && !isSquareAttacked(row, 6, color)) {
                moves.push({ from: { r, c }, to: { r: row, c: 6 }, flags: 'castle-k' });
            }
        }
        // Queenside
        if (rights.q && !gameState.board[row][3] && !gameState.board[row][2] && !gameState.board[row][1]) {
            if (!isSquareAttacked(row, 3, color) && !isSquareAttacked(row, 2, color)) { // d1, c1
                moves.push({ from: { r, c }, to: { r: row, c: 2 }, flags: 'castle-q' });
            }
        }
    }
}

// --- Helpers for Check Detection ---

function isSquareAttacked(r, c, myColor) {
    // Check if any opponent piece can move to (r, c)
    const opponentColor = myColor === 'w' ? 'b' : 'w';
    // Simplified: Reverse check. pretend a piece of 'myColor' is at r,c and see if it hits opponent pieces of relevant types.

    // 1. Pawn attacks
    const forward = myColor === 'w' ? -1 : 1; // Look "up" for white pawns attacking us? No, opponent pawns attack "down"
    const pawnDir = myColor === 'w' ? -1 : 1;
    // Actually, if I am White King at (r,c), I am attacked by Black Pawn if Black pawn is at (r-1, c+/-1) looking from Black's perspective?
    // Black pawn at r-1 moves to r+1 (down). So if I am at r, attack comes from r-1.
    // Wait, row 0 is Top (Black). Black pawns at row 1 move to row 2.
    // So if I am White at row 6, Black pawn at row 5 can attack me.

    // Let's just iterate all opponent pieces for correctness first (optimize later)
    for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++) {
            const p = gameState.board[i][j];
            if (p && p.color === opponentColor) {
                // Get moves for this piece (pseudo)
                // Warning: Infinite recursion if we use getLegalMoves -> isAttacked -> getLegalMoves.
                // We must use specific attack logic or a "getAttacks" function.
                if (canPieceAttack(i, j, r, c, p)) return true;
            }
        }
    }
    return false;
}

function canPieceAttack(fr, fc, tr, tc, piece) {
    const dr = tr - fr;
    const dc = tc - fc;
    const absDr = Math.abs(dr);
    const absDc = Math.abs(dc);

    if (piece.type === 'p') {
        const forward = piece.color === 'w' ? -1 : 1;
        return (dr === forward && (dc === 1 || dc === -1));
    }
    if (piece.type === 'n') {
        return (absDr === 2 && absDc === 1) || (absDr === 1 && absDc === 2);
    }
    if (piece.type === 'k') {
        return absDr <= 1 && absDc <= 1;
    }
    if (piece.type === 'b' || piece.type === 'q') { // Diagonal
        if (absDr === absDc) {
            return isPathClear(fr, fc, tr, tc);
        }
    }
    if (piece.type === 'r' || piece.type === 'q') { // Straight
        if (dr === 0 || dc === 0) {
            return isPathClear(fr, fc, tr, tc);
        }
    }
    return false;
}

function isPathClear(fr, fc, tr, tc) {
    const dr = Math.sign(tr - fr);
    const dc = Math.sign(tc - fc);
    let r = fr + dr;
    let c = fc + dc;
    while (r !== tr || c !== tc) {
        if (gameState.board[r][c]) return false;
        r += dr;
        c += dc;
    }
    return true;
}

function isInCheck(color) {
    // Find King
    let kR, kC;
    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            if (gameState.board[r][c] && gameState.board[r][c].type === 'k' && gameState.board[r][c].color === color) {
                kR = r; kC = c; break;
            }
        }
    }
    if (kR === undefined) return true; // Should not happen
    return isSquareAttacked(kR, kC, color);
}

// --- Move Execution ---

function simulateMove(move) {
    // Returns info to undo
    const { from, to, capture, flags } = move;
    const saved = {
        movedPiece: gameState.board[from.r][from.c],
        capturedPiece: gameState.board[to.r][to.c], // Should be same as capture
        enPassantTarget: gameState.enPassant,
        castling: JSON.parse(JSON.stringify(gameState.castling)), // deep copy
        from, to
    };

    // Execute
    gameState.board[to.r][to.c] = gameState.board[from.r][from.c];
    gameState.board[from.r][from.c] = null;

    // Flags
    if (flags === 'en-passant') {
        // Remove pawn
        const pawnRow = from.r; // captured pawn is on the same rank as start
        const pawnCol = to.c;
        // Wait, start is from.r, to.r. Captured pawn is at [from.r][to.c]
        gameState.board[from.r][to.c] = null;
    }

    // Update King pos for check? automatically handled by board scan
    return saved;
}

function undoSimulatedMove(move, saved) {
    const { from, to, flags } = move;
    gameState.board[from.r][from.c] = saved.movedPiece;
    gameState.board[to.r][to.c] = saved.capturedPiece;

    if (flags === 'en-passant') {
        const pawnRow = from.r;
        const opponentColor = saved.movedPiece.color === 'w' ? 'b' : 'w';
        gameState.board[from.r][to.c] = { type: 'p', color: opponentColor };
    }

    gameState.enPassant = saved.enPassantTarget;
    gameState.castling = saved.castling;
}

// Actual Move Logic
function makeMove(move) {
    const { from, to, flags, capture } = move;

    // 1. Move piece
    const piece = gameState.board[from.r][from.c];
    gameState.board[to.r][to.c] = piece;
    gameState.board[from.r][from.c] = null;

    // 2. Handle Flags
    gameState.enPassant = null; // Reset for next turn

    if (piece.type === 'p' && Math.abs(to.r - from.r) === 2) {
        gameState.enPassant = { r: (from.r + to.r) / 2, c: from.c, targetPawn: { r: to.r, c: to.c } };
    }

    if (flags === 'en-passant') {
        gameState.board[from.r][to.c] = null; // Captured pawn
    }

    if (flags === 'castle-k') {
        // Move Rook from h to f
        const row = from.r;
        const rook = gameState.board[row][7];
        gameState.board[row][5] = rook;
        gameState.board[row][7] = null;
    }
    if (flags === 'castle-q') {
        // Move Rook from a to d
        const row = from.r;
        const rook = gameState.board[row][0];
        gameState.board[row][3] = rook;
        gameState.board[row][0] = null;
    }

    // Castling Rights Loss
    if (piece.type === 'k') {
        gameState.castling[piece.color].k = false;
        gameState.castling[piece.color].q = false;
    }
    if (piece.type === 'r') {
        if (from.c === 0) gameState.castling[piece.color].q = false;
        if (from.c === 7) gameState.castling[piece.color].k = false;
    }

    // Promotion (Auto Queen for now, Add UI later)
    if (piece.type === 'p' && (to.r === 0 || to.r === 7)) {
        piece.type = 'q'; // Default
    }

    // 3. Update Global State
    move.piece = piece; // Attach for history
    gameState.turn = gameState.turn === 'w' ? 'b' : 'w';
    gameState.moves.push(move);
    addHistoryItem(move);

    if (gameState.gameOver) {
        playSound('check'); // or game over sound
    } else if (isInCheck(gameState.turn)) {
        playSound('check');
    } else if (capture) {
        playSound('capture');
    } else {
        playSound('move');
    }

    // 4. Check & Mate
    if (isInCheck(gameState.turn)) {
        // Check for mate
        if (getAllLegalMoves(gameState.turn).length === 0) {
            gameState.gameOver = true;
            const winner = gameState.turn === 'w' ? 'Black' : (gameState.playerName || 'White');
            document.getElementById('game-status').innerText = `CHECKMATE! ${winner} Wins!`;
            showWinModal(winner);
            triggerConfetti();
        } else {
            document.getElementById('game-status').innerText = 'CHECK!';
        }
    } else {
        // Stalemate?
        if (getAllLegalMoves(gameState.turn).length === 0) {
            gameState.gameOver = true;
            document.getElementById('game-status').innerText = 'Draw (Stalemate)';
            showWinModal('Draw');
        } else {
            document.getElementById('game-status').innerText = '';
        }
    }

    updateStatus();
    renderBoard();

    // AI Trigger Logic
    if (!gameState.gameOver) {
        if (gameState.mode === 'cvc') {
            // Auto play next move
            setTimeout(makeAIMove, 100); // Fast for demo
        } else if (gameState.mode === 'hvc' && gameState.turn === 'b') {
            setTimeout(makeAIMove, 500);
        }
    }
}

function getAllLegalMoves(color) {
    let allMoves = [];
    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            const p = gameState.board[r][c];
            if (p && p.color === color) {
                allMoves.push(...getLegalMoves(r, c));
            }
        }
    }
    return allMoves;
}

// --- UI Interaction ---

function onSquareClick(e) {
    if (gameState.gameOver) return;

    // Block interaction based on mode
    if (gameState.mode === 'cvc') return; // Viewer only
    if (gameState.mode === 'hvc' && gameState.turn === 'b') return; // Wait for AI

    const squareEl = e.target.closest('.square');
    if (!squareEl) return;

    const r = parseInt(squareEl.dataset.r);
    const c = parseInt(squareEl.dataset.c);

    // 1. If clicked on a legal move target
    const move = gameState.legalMoves.find(m => m.to.r === r && m.to.c === c);
    if (move && gameState.selectedSquare) {
        makeMove(move);
        gameState.selectedSquare = null;
        gameState.legalMoves = [];
        clearHighlights();
        renderBoard(); // Re-render to clear highlights and show move
        return;
    }

    // 2. Select Piece
    const piece = gameState.board[r][c];
    if (piece && piece.color === gameState.turn) {
        gameState.selectedSquare = { r, c };
        gameState.legalMoves = getLegalMoves(r, c);
        highlightSquares();
    } else {
        // Deselect
        gameState.selectedSquare = null;
        gameState.legalMoves = [];
        clearHighlights();
    }
}

function highlightSquares() {
    clearHighlights();
    // Highlight selected
    if (gameState.selectedSquare) {
        const { r, c } = gameState.selectedSquare;
        const selEl = document.querySelector(`.square[data-r="${r}"][data-c="${c}"]`);
        if (selEl) selEl.classList.add('highlight');
    }

    // Hint dots
    gameState.legalMoves.forEach(m => {
        const sq = document.querySelector(`.square[data-r="${m.to.r}"][data-c="${m.to.c}"]`);
        if (sq) {
            const dot = document.createElement('div');
            dot.className = 'hint-dot';
            sq.appendChild(dot);
        }
    });
}

function clearHighlights() {
    document.querySelectorAll('.square').forEach(el => el.classList.remove('highlight'));
    document.querySelectorAll('.hint-dot').forEach(el => el.remove());
}

function addHistoryItem(move) {
    const list = document.getElementById('move-history');
    const note = getNotation(move);

    // If white, create new row
    if (move.piece.color === 'w') {
        const row = document.createElement('div');
        row.className = 'move-row';
        row.innerHTML = `<span>${Math.ceil((gameState.moves.length) / 2)}.</span><span>${note}</span><span></span>`;
        list.appendChild(row);
    } else {
        // Find last row and add black move
        const rows = list.querySelectorAll('.move-row');
        if (rows.length > 0) {
            rows[rows.length - 1].lastElementChild.innerText = note;
        }
    }
    // Smart Auto-scroll: Only scroll if user is already at the bottom
    const isAtBottom = list.scrollHeight - list.clientHeight <= list.scrollTop + 10;

    // Always scroll to bottom if they were at bottom or it's early in the game
    if (isAtBottom || list.scrollHeight < list.clientHeight * 1.5) {
        list.scrollTop = list.scrollHeight;
    }
}

function getNotation(move) {
    // Simplified algebraic
    const from = FILES[move.from.c] + (8 - move.from.r);
    const to = FILES[move.to.c] + (8 - move.to.r);
    const piece = move.piece.type !== 'p' ? move.piece.type.toUpperCase() : '';
    const capture = move.capture ? 'x' : '';
    return `${piece}${capture}${to}`;
}

// --- Status & Timer ---

function startTimer() {
    if (gameState.timerInterval) clearInterval(gameState.timerInterval);
    gameState.timerInterval = setInterval(() => {
        if (gameState.gameOver) return;

        const c = gameState.turn;
        gameState.timers[c]--;

        const min = Math.floor(gameState.timers[c] / 60);
        const sec = gameState.timers[c] % 60;
        const timeStr = `${min}:${sec.toString().padStart(2, '0')}`;

        document.getElementById(`time-${c}`).innerText = timeStr;

        if (gameState.timers[c] <= 0) {
            gameState.gameOver = true;
            document.getElementById('game-status').innerText = "Time's Up!";
        }
    }, 1000);
}

function updateStatus() {
    const textEl = document.getElementById('turn-text');
    const dotEl = document.querySelector('.turn-dot');

    if (gameState.turn === 'w') {
        textEl.innerText = "White's Turn";
        dotEl.className = 'turn-dot white-turn';
        document.querySelector('.player-timer').classList.add('active');
        document.querySelector('.opponent-timer').classList.remove('active');
    } else {
        textEl.innerText = "Black's Turn";
        dotEl.className = 'turn-dot black-turn';
        document.querySelector('.player-timer').classList.remove('active');
        document.querySelector('.opponent-timer').classList.add('active');
    }
}

// --- AI Implementation ---

const PIECE_VALUES = { p: 10, n: 32, b: 33, r: 50, q: 90, k: 20000 };
const PST_PAWN = [
    [0, 0, 0, 0, 0, 0, 0, 0],
    [50, 50, 50, 50, 50, 50, 50, 50],
    [10, 10, 20, 30, 30, 20, 10, 10],
    [5, 5, 10, 25, 25, 10, 5, 5],
    [0, 0, 0, 20, 20, 0, 0, 0],
    [5, -5, -10, 0, 0, -10, -5, 5],
    [5, 10, 10, -20, -20, 10, 10, 5],
    [0, 0, 0, 0, 0, 0, 0, 0]
];
const PST_KNIGHT = [
    [-50, -40, -30, -30, -30, -30, -40, -50],
    [-40, -20, 0, 0, 0, 0, -20, -40],
    [-30, 0, 10, 15, 15, 10, 0, -30],
    [-30, 5, 15, 20, 20, 15, 5, -30],
    [-30, 0, 15, 20, 20, 15, 0, -30],
    [-30, 5, 10, 15, 15, 10, 5, -30],
    [-40, -20, 0, 5, 5, 0, -20, -40],
    [-50, -40, -30, -30, -30, -30, -40, -50]
];

function evaluateBoard() {
    let score = 0;
    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            const p = gameState.board[r][c];
            if (!p) continue;

            let val = PIECE_VALUES[p.type];

            // Position Bonus
            let pScore = 0;
            if (p.type === 'p') pScore = PST_PAWN[p.color === 'w' ? r : 7 - r][c];
            if (p.type === 'n') pScore = PST_KNIGHT[p.color === 'w' ? r : 7 - r][c];
            if (p.type !== 'p' && p.type !== 'n' && p.type !== 'k') {
                if (r > 2 && r < 5 && c > 2 && c < 5) pScore = 15;
            }

            if (p.color === 'w') score += (val * 1 + pScore * 0.1);
            else score -= (val * 1 + pScore * 0.1);
        }
    }
    return score;
}

function makeAIMove() {
    if (gameState.gameOver) return;

    // Difficulty Settings
    let depth = 2;
    if (gameState.difficulty === 'beginner') depth = 1;
    if (gameState.difficulty === 'intermediate') depth = 3;
    if (gameState.difficulty === 'pro') depth = 3;

    const t0 = performance.now();

    // Use setTimeout to allow UI to render first
    setTimeout(() => {
        const bestMove = getBestMove(depth);
        const t1 = performance.now();
        console.log(`AI Thought Time: ${Math.round(t1 - t0)}ms`);

        if (bestMove) {
            makeMove(bestMove);
        } else {
            // Game Over logic should handle this
        }
    }, 50);
}

function getBestMove(depth) {
    const isMaximizing = gameState.turn === 'w';
    const moves = getAllLegalMoves(gameState.turn); // Get moves for current turn (w or b)

    if (moves.length === 0) return null;

    moves.sort((a, b) => (b.capture ? 10 : 0) - (a.capture ? 10 : 0));
    moves.sort(() => Math.random() - 0.5);

    let bestMove = moves[0];
    let bestValue = isMaximizing ? -Infinity : Infinity;
    let alpha = -Infinity;
    let beta = Infinity;

    for (const move of moves) {
        const saved = simulateMove(move);
        const value = minimax(depth - 1, alpha, beta, !isMaximizing);
        undoSimulatedMove(move, saved);

        if (isMaximizing) {
            if (value > bestValue) {
                bestValue = value;
                bestMove = move;
            }
            alpha = Math.max(alpha, bestValue);
        } else {
            if (value < bestValue) {
                bestValue = value;
                bestMove = move;
            }
            beta = Math.min(beta, bestValue);
        }

        if (beta <= alpha) break;
    }
    return bestMove;
}

function minimax(depth, alpha, beta, isMaximizing) {
    if (depth === 0) return evaluateBoard();

    const moves = getAllLegalMoves(isMaximizing ? 'w' : 'b');

    if (moves.length === 0) {
        if (isInCheck(isMaximizing ? 'w' : 'b')) return isMaximizing ? -100000 : 100000;
        return 0; // Stalemate
    }

    if (isMaximizing) {
        let maxEval = -Infinity;
        for (const move of moves) {
            const saved = simulateMove(move);
            const score = minimax(depth - 1, alpha, beta, false);
            undoSimulatedMove(move, saved);
            maxEval = Math.max(maxEval, score);
            alpha = Math.max(alpha, score);
            if (beta <= alpha) break;
        }
        return maxEval;
    } else {
        let minEval = Infinity;
        for (const move of moves) {
            const saved = simulateMove(move);
            const score = minimax(depth - 1, alpha, beta, true);
            undoSimulatedMove(move, saved);
            minEval = Math.min(minEval, score);
            beta = Math.min(beta, score);
            if (beta <= alpha) break;
        }
        return minEval;
    }
}

// --- Sound Effects ---
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSound(type) {
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => { });

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    const now = audioCtx.currentTime;

    if (type === 'move') {
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(50, now + 0.1);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);
    } else if (type === 'capture') {
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(100, now + 0.15);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.15);
    } else if (type === 'check') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(800, now);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
    }
}

function setupEventListeners() {
    const board = document.getElementById('chessboard');
    board.removeEventListener('click', onSquareClick);
    board.addEventListener('click', onSquareClick);

    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            gameState.difficulty = e.target.dataset.mode;
        });
    });
}
setupEventListeners();

// Initial Setup
const modeCards = document.querySelectorAll('.mode-card');
modeCards.forEach(card => {
    card.addEventListener('click', () => {
        modeCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
    });
});

function startGame() {
    const nameInput = document.getElementById('player-name-input');
    const name = nameInput.value.trim() || 'Player';
    gameState.playerName = name;

    // Get Selected Mode
    const selectedMode = document.querySelector('.mode-card.selected').dataset.value;
    gameState.mode = selectedMode;

    // Update Sidebar UI to match
    const playTypeSelect = document.getElementById('play-type');
    if (playTypeSelect) playTypeSelect.value = selectedMode;

    if (gameState.mode === 'cvc') {
        gameState.playerName = 'Computer';
    }
    document.getElementById('player-label-white').innerText = gameState.playerName;

    document.getElementById('start-modal').classList.add('hidden');

    initGame();
    startTimer();

    // Trigger AI if CvC (White starts)
    if (gameState.mode === 'cvc') {
        setTimeout(makeAIMove, 1000);
    }
}

document.getElementById('btn-start-game').addEventListener('click', startGame);
document.getElementById('player-name-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') startGame();
});

document.getElementById('btn-restart').addEventListener('click', () => {
    initGame();
    startTimer();
    if (gameState.mode === 'cvc') {
        setTimeout(makeAIMove, 1000);
    }
});
document.getElementById('btn-undo').addEventListener('click', () => {
    if (gameState.mode === 'cvc') return; // No undo in demo
    alert('Undo is disabled in this version for stability.');
});

// Init board visually but don't start game until name entered
initBoard();
renderBoard();
// initGame(); // Removed

function showWinModal(winner) {
    const modal = document.getElementById('win-modal');
    const title = document.getElementById('win-title');
    const msg = document.getElementById('win-message');

    modal.classList.remove('hidden');

    if (winner === 'Draw') {
        title.innerText = 'Draw!';
        msg.innerText = 'The game ended in a Stalemate.';
        document.querySelector('.trophy-icon').innerText = '🤝';
    } else {
        title.innerText = 'Victory!';
        msg.innerText = `${winner} Wins by Checkmate!`;
        document.querySelector('.trophy-icon').innerText = '🏆';
    }
}

document.getElementById('btn-play-again').addEventListener('click', () => {
    document.getElementById('win-modal').classList.add('hidden');
    initGame();
    startTimer();
    if (gameState.mode === 'cvc') {
        setTimeout(makeAIMove, 1000);
    }
});

function triggerConfetti() {
    const container = document.getElementById('confetti-container');
    const colors = ['#f00', '#0f0', '#00f', '#ff0', '#0ff', '#f0f', '#ffa500'];

    for (let i = 0; i < 150; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.width = Math.random() * 10 + 5 + 'px';
        confetti.style.height = confetti.style.width;
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.animationDuration = Math.random() * 3 + 2 + 's';

        container.appendChild(confetti);

        // Remove after animation
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

