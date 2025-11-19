const canvas = document.getElementById("mazeCanvas");
const ctx = canvas.getContext("2d");

const tile = 40;

// Simple maze layout (1 = wall, 0 = path)
const maze = [
    [1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,1,0,0,0,1],
    [1,0,1,1,0,1,0,1,0,1],
    [1,0,1,0,0,0,0,1,0,1],
    [1,0,1,0,1,1,0,1,0,1],
    [1,0,0,0,0,0,0,1,0,1],
    [1,1,1,1,1,1,0,1,0,1],
    [1,0,0,0,0,0,0,1,0,1],
    [1,0,1,1,1,1,1,1,0,1],
    [1,0,0,0,0,0,0,0,0,1]
];

// Player start position
let player = { x: 1, y: 1 };

// Draw maze
function drawMaze() {
    for (let y = 0; y < maze.length; y++) {
        for (let x = 0; x < maze[y].length; x++) {
            if (maze[y][x] === 1) {
                ctx.fillStyle = "white"; // wall
            } else {
                ctx.fillStyle = "black"; // path
            }
            ctx.fillRect(x * tile, y * tile, tile, tile);
        }
    }
}

// Draw player
function drawPlayer() {
    ctx.fillStyle = "red";
    ctx.beginPath();
    ctx.arc(
        player.x * tile + tile / 2,
        player.y * tile + tile / 2,
        tile / 3,
        0,
        Math.PI * 2
    );
    ctx.fill();
}

// Check wall
function isWall(x, y) {
    return maze[y][x] === 1;
}

// Handle movement
document.addEventListener("keydown", (e) => {
    let newX = player.x;
    let newY = player.y;

    if (e.key === "ArrowUp") newY--;
    if (e.key === "ArrowDown") newY++;
    if (e.key === "ArrowLeft") newX--;
    if (e.key === "ArrowRight") newX++;

    if (!isWall(newX, newY)) {
        player.x = newX;
        player.y = newY;
    }

    update();
});

// Update screen
function update() {
    drawMaze();
    drawPlayer();
}

update();
