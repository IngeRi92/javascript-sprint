function initializeChessboard(){
    const board = document.createElement("div");
    board.className = "chessboard";
    let previoslySelected = null;

    for(let row = 1; row <=8; row++){
        for(let col = 1; col <= 8; col++){
            const square = document.createElement("div");
            square.classList.add("square");
            square.id = `square-${row}-${col}`;
            const isWhite = (row + col) % 2 === 0;
            square.classList.add(isWhite ? "white" : "black");
            square.addEventListener("click", ()=> {
                if (previoslySelected === square) {
                    square.classList.remove("selected");
                    previoslySelected = null;
                    return;
                }
                if(previoslySelected && previoslySelected !== square){
                    previoslySelected.classList.remove("selected");
                }
                square.classList.add("selected");
                previoslySelected = square;
            });
            board.appendChild(square);
        }
    }
    document.body.appendChild(board);
}