// Nhân vật: sprite pixel vẽ bằng ký tự (mỗi ký tự = 1 pixel)
const COLORS = {
  o: "#120e18",
  h: "#2f6b4f",
  H: "#47936a",
  s: "#f2c193",
  e: "#1b1726",
  c: "#8c2f39",
  C: "#b8444a",
  t: "#6b4a2f",
  g: "#e8c15a",
  b: "#3a2a2a",
  m: "#cfd6e0",
};

const BODY = {
  down: [
    ".....oooo.....",
    "...ooHHHHoo...",
    "..oHHHHHHhho..",
    "..oHhoooohho..",
    "..ohossssoho..",
    "..ohsessesho..",
    "..oossssssoo..",
    ".ocCCCCCCCcco.",
    ".oCcttttttcCo.",
    ".osottggttoso.",
    ".oocttttttcoo.",
  ],
  up: [
    ".....oooo.....",
    "...ooHHHHoo...",
    "..oHHHHHHhho..",
    "..oHHHHHhhho..",
    "..oHHHHhhhho..",
    "..ohHhhhhhho..",
    "..oohhhhhhoo..",
    ".ocCCCCCCCcco.",
    ".oCCCCCCCcccm.",
    ".osCCCCCccmso.",
    ".oocCCCCcccoo.",
  ],
  right: [
    ".....oooo.....",
    "...ooHHHHoo...",
    "..oHHHHHHhho..",
    "..ohhhhooooo..",
    "..ohhhossso...",
    "..ohhhsseso...",
    "..oohhsssso...",
    "..ocCCCCCco...",
    ".ocCcttsto....",
    ".ocCcttgto....",
    ".occcttttto...",
  ],
};
const LEGS = [
  ["...obbooobbo..", "...ooo..ooo..."],
  ["...obbooooo...", "...ooo........"],
  ["...oooooobbo..", "........ooo..."],
];

const Player = {
  x: 154,
  y: 90, // góc trên-trái của hộp va chạm (ở chân)
  w: 10,
  h: 8,
  dir: "down",
  anim: 0,
  moving: false,
  dashLeft: 0,

  dirVector() {
    return { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[
      this.dir
    ];
  },

  update(dt) {
    let dx = Input.down("KeyD", "ArrowRight") - Input.down("KeyA", "ArrowLeft");
    let dy = Input.down("KeyS", "ArrowDown") - Input.down("KeyW", "ArrowUp");
    this.moving = !!(dx || dy);
    if (dx) this.dir = dx > 0 ? "right" : "left";
    else if (dy) this.dir = dy > 0 ? "down" : "up";

    if (Input.down("Space")) Skills.dash(this);
    if (Input.down("KeyJ")) Skills.hit(this);

    let speed = CONFIG.playerSpeed;
    if (this.dashLeft > 0) {
      this.dashLeft -= dt;
      speed = CONFIG.dashSpeed;
      if (!this.moving) [dx, dy] = this.dirVector();
    }

    const len = Math.hypot(dx, dy) || 1; // đi chéo không nhanh hơn
    this.move((dx / len) * speed * dt, 0);
    this.move(0, (dy / len) * speed * dt);
    this.anim = this.moving ? this.anim + dt * 8 : 0;
  },

  move(mx, my) {
    if (!Room.blocked(this.x + mx, this.y + my, this.w, this.h)) {
      this.x += mx;
      this.y += my;
    }
  },

  draw(ctx) {
    const flip = this.dir === "left";
    const frame = this.moving ? [1, 0, 2, 0][Math.floor(this.anim) % 4] : 0;
    // nhún khi bước, thở khi đứng yên
    const bob = this.moving
      ? frame === 0
        ? -1
        : 0
      : Math.floor(performance.now() / 500) % 2
        ? 1
        : 0;
    const ox = Math.round(this.x) - 2,
      oy = Math.round(this.y) - 5;
    const paint = (rows, top) =>
      rows.forEach((row, r) =>
        [...row].forEach((c, i) => {
          if (c === ".") return;
          ctx.fillStyle = COLORS[c];
          ctx.fillRect(ox + (flip ? 13 - i : i), oy + top + r, 1, 1);
        }),
      );
    ctx.fillStyle = "rgba(0,0,0,.4)";
    ctx.fillRect(ox + 2, oy + 12, 10, 2);
    paint(LEGS[frame], 11);
    paint(BODY[flip ? "right" : this.dir], bob);
  },
};
