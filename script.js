// Maze layout (1 = wall, 0 = path)
const maze = [
  [1,1,1,1,1,1,1,1,1,1],
  [1,0,0,0,1,0,0,0,0,1],
  [1,0,1,0,1,0,1,1,0,1],
  [1,0,1,0,0,0,0,1,0,1],
  [1,0,1,1,1,1,0,1,0,1],
  [1,0,0,0,0,1,0,1,0,1],
  [1,1,1,1,0,1,0,1,0,1],
  [1,0,0,1,0,0,0,0,0,1],
  [1,0,1,0,0,1,1,1,0,1],
  [1,1,1,1,1,1,1,1,1,1]
];

const canvas = document.getElementById("mazeCanvas");
const ctx = canvas.getContext("2d");

const tile = 30;

let player = { x: 1, y: 1 };
const goal = { x: 8, y: 8 };

function drawMaze() {
  for (let y = 0; y < 10; y++) {
    for (let x = 0; x < 10; x++) {
      ctx.fillStyle = maze[y][x] === 1 ? "black" : "white";
      ctx.fillRect(x * tile, y * tile, tile, tile);
    }
  }

  // draw goal
  ctx.fillStyle = "limegreen";
  ctx.fillRect(goal.x * tile, goal.y * tile, tile, tile);

  // draw player
  ctx.fillStyle = "red";
  ctx.beginPath();
  ctx.arc(player.x * tile + 15, player.y * tile + 15, 10, 0, Math.PI * 2);
  ctx.fill();
}

document.addEventListener("keydown", (e) => {
  let nx = player.x;
  let ny = player.y;

  if (e.key === "ArrowUp") ny--;
  if (e.key === "ArrowDown") ny++;
  if (e.key === "ArrowLeft") nx--;
  if (e.key === "ArrowRight") nx++;

  if (maze[ny][nx] === 0) {
    player.x = nx;
    player.y = ny;
  }

  drawMaze();

  if (player.x === goal.x && player.y === goal.y) {
    setTimeout(() => alert("🎉 You Won!"), 100);
  }
});

drawMaze();
