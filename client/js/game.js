const board = new GoBoard('goBoard', 19);
let currentTurn = 'black'; // Black usually starts
let isProcessing = false;

const logDiv = document.getElementById('log');
function log(msg) {
    logDiv.innerHTML += `<div>${msg}</div>`;
    logDiv.scrollTop = logDiv.scrollHeight;
}

const gtpColumns = "ABCDEFGHJKLMNOPQRST";

function toGTP(x, y) {
    const col = gtpColumns[x];
    const row = 19 - y;
    return `${col}${row}`;
}

function fromGTP(vertex) {
    if (!vertex || vertex.toLowerCase() === 'pass' || vertex.toLowerCase() === 'resign') return null;
    vertex = vertex.toUpperCase();
    const colChar = vertex[0];
    const rowNum = parseInt(vertex.substring(1));
    
    const x = gtpColumns.indexOf(colChar);
    const y = 19 - rowNum;
    
    if (x === -1 || isNaN(y)) return null;
    return { x, y };
}

board.canvas.addEventListener('click', async (e) => {
    if (isProcessing) return;
    if (currentTurn !== 'black') return; // Human is black for now

    const rect = board.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const coord = board.getCoordAt(x, y);
    if (!coord) return;
    
    // Optimistic UI update check (or wait for server)
    if (board.boardState[coord.x][coord.y] !== null) return;
    
    const vertex = toGTP(coord.x, coord.y);
    log(`Attempting Black to ${vertex}`);
    
    isProcessing = true;

    try {
        // Send move to server
        const res = await fetch('/api/play', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ color: 'black', vertex: vertex })
        });
        
        const data = await res.json();
        
        if (data.status === 'ok') {
            board.placeStone(coord.x, coord.y, 'black');
            currentTurn = 'white';
            document.getElementById('turnIndicator').textContent = "White's (AI) Turn";
            
            // Trigger AI move
            setTimeout(getAIMove, 500);
        } else {
            log(`Error: ${data.message}`);
            isProcessing = false;
        }
    } catch (err) {
        log(`Create error: ${err}`);
        isProcessing = false;
    }
});

async function getAIMove() {
    try {
        const res = await fetch('/api/genmove', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ color: 'white' })
        });
        
        const data = await res.json();
        
        if (data.status === 'ok') {
            const move = data.move;
            log(`AI played ${move}`);
            
            if (move.toLowerCase() === 'pass') {
                log("AI Passes");
            } else if (move.toLowerCase() === 'resign') {
                log("AI Resigns");
            } else {
                const coord = fromGTP(move);
                if (coord) {
                    board.placeStone(coord.x, coord.y, 'white');
                }
            }
            
            currentTurn = 'black';
            document.getElementById('turnIndicator').textContent = "Black's Turn";
        } else {
            log(`AI Error: ${data.message}`);
        }
    } catch (err) {
        log(`AI network error: ${err}`);
    } finally {
        isProcessing = false;
    }
}

document.getElementById('newGameBtn').addEventListener('click', async () => {
    board.clear();
    log("Starting new game...");
    try {
        await fetch('/api/reset', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ size: 19 })
        });
        currentTurn = 'black';
        isProcessing = false;
        log("Game reset.");
    } catch (err) {
        log("Error resetting game");
    }
});
