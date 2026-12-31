// Bản đồ: # vách, . nền, B đá, C pha lê, 1/2/3 quặng đồng/sắt/vàng
const EDGE = "####################",
  MID = "#..................#";
const MAPS = {
  village: {
    name: "Làng Hang",
    dark: 0,
    floor: "#c9a877",
    dot: "#b59363",
    wall: "#7d6a58",
    portals: [
      { c: 2, r: 9, to: "dungeon", color: "#b04ad8", label: "Hầm ngục" },
      { c: 17, r: 9, to: "mine", color: "#3fc4d6", label: "Hang đá" },
    ],
    map: [
      EDGE,
      "#C................C#",
      MID,
      MID,
      MID,
      MID,
      MID,
      "#B................B#",
      MID,
      MID,
      MID,
      EDGE,
    ],
  },
  dungeon: {
    name: "Hầm ngục",
    dark: 0.85,
    floor: "#4a4047",
    dot: "#5e5257",
    wall: "#2b2737",
    portals: [
      { c: 2, r: 2, to: "village", color: "#ffd45a", label: "Về làng" },
    ],
    map: [
      EDGE,
      MID,
      MID,
      "#.....BB...........#",
      MID,
      "#..........BB......#",
      MID,
      "#...BB.............#",
      "#.............BB...#",
      MID,
      MID,
      EDGE,
    ],
  },
  mine: {
    name: "Hang đá",
    dark: 0.55,
    floor: "#5b5048",
    dot: "#70645a",
    wall: "#38302c",
    portals: [
      { c: 2, r: 2, to: "village", color: "#ffd45a", label: "Về làng" },
    ],
    map: [EDGE, MID, MID, MID, MID, MID, MID, MID, MID, MID, MID, EDGE],
  },
};

const Room = {
  id: "village",
  map: [],
  cache: null,
  get info() {
    return MAPS[this.id];
  },
  load(id) {
    this.id = id;
    this.map = this.info.map.slice();
    this.cache = null;
    Player.x = id === "village" ? 154 : 66;
    Player.y = id === "village" ? 100 : 36;
    Skills.projectiles = [];
    Monsters.spawn(id === "dungeon" ? 6 : 0);
    if (id === "mine") Mine.fill();
  },
  set(c, r, ch) {
    this.map[r] = this.map[r].slice(0, c) + ch + this.map[r].slice(c + 1);
    this.cache = null;
  },
  isSolid(x, y) {
    const row = this.map[Math.floor(y / 16)];
    return !row || row[Math.floor(x / 16)] !== ".";
  },
  blocked(x, y, w, h) {
    return (
      this.isSolid(x, y) ||
      this.isSolid(x + w - 0.01, y) ||
      this.isSolid(x, y + h - 0.01) ||
      this.isSolid(x + w - 0.01, y + h - 0.01)
    );
  },
  build() {
    const cv = Object.assign(document.createElement("canvas"), {
      width: 320,
      height: 192,
    });
    const g = cv.getContext("2d"),
      m = this.info;
    const rect = (col, x, y, w, h) => {
      g.fillStyle = col;
      g.fillRect(x, y, w, h);
    };
    this.map.forEach((row, r) =>
      [...row].forEach((ch, c) => {
        const x = c * 16,
          y = r * 16,
          n = (c * 7 + r * 13) % 11;
        rect(m.floor, x, y, 16, 16);
        rect(m.dot, x + n, y + ((n * 3) % 14), 2, 1);
        rect(m.dot, x + ((n * 5) % 14), y + n, 1, 2);
        if (ch === "#") {
          rect(m.wall, x, y, 16, 16);
          rect("rgba(255,255,255,.15)", x + (n % 8), y + 2, 8, 3);
          rect("rgba(0,0,0,.3)", x, y + 11, 16, 5);
        } else if (ch !== ".") {
          rect("rgba(0,0,0,.3)", x + 1, y + 12, 14, 3);
          if (ch === "C") {
            rect("#3fc4d6", x + 4, y + 4, 3, 10);
            rect("#c4fbff", x + 8, y + 1, 3, 13);
            return;
          }
          rect("#6f6670", x + 2, y + 4, 12, 10);
          rect("#9a909c", x + 4, y + 2, 8, 4);
          const ore = { 1: "#e07b39", 2: "#dfe8f2", 3: "#ffd629" }[ch];
          if (ore)
            [
              [4, 6],
              [9, 4],
              [8, 10],
            ].forEach(([a, b]) => rect(ore, x + a, y + b, 3, 2));
        }
      }),
    );
    this.cache = cv;
  },
  draw(ctx, t) {
    if (!this.cache) this.build();
    ctx.drawImage(this.cache, 0, 0);
    for (const p of this.info.portals) {
      const x = p.c * 16 + 8,
        y = p.r * 16 + 8;
      for (let i = 3; i > 0; i--) {
        ctx.fillStyle = i % 2 ? p.color : "#fff";
        const s = i * 2.5 + Math.sin(t * 5 + i);
        ctx.beginPath();
        ctx.ellipse(x, y, s, s * 1.3, 0, 0, 7);
        ctx.fill();
      }
    }
  },
};
