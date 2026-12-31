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
        if (this.id === "village" && ch === ".") {
          // Nền làng: gạch đất ấm xen kẽ, đường đá chữ thập nối 2 cổng
          rect((c + r) % 2 ? "#d2b183" : "#c9a877", x, y, 16, 16);
          rect("rgba(120,84,50,.35)", x, y + 15, 16, 1);
          rect("rgba(120,84,50,.35)", x + 15, y, 1, 16);
          rect("#b59363", x + n, y + ((n * 3) % 14), 2, 1);
          if ((c >= 9 && c <= 10) || (r >= 5 && r <= 6)) {
            rect("#a89a8c", x, y, 16, 16); // đường đá
            rect("#8f8172", x, y + 15, 16, 1);
            rect("#8f8172", x + 15, y, 1, 16);
            rect("#bfb2a2", x + 2 + (n % 9), y + 3 + (n % 8), 4, 2);
            if (c === 9 && r >= 5 && r <= 6) rect("#7a4a3a", x, y, 2, 16);
            if (c === 10 && r >= 5 && r <= 6) rect("#7a4a3a", x + 14, y, 2, 16);
          }
          if (c >= 9 && c <= 10 && r >= 5 && r <= 6) {
            rect("#8c2f39", x, y, 16, 16); // thảm đỏ giữa làng
            rect(
              "#e8c15a",
              x + (c === 9 ? 1 : 13),
              y + (r === 5 ? 1 : 13),
              2,
              2,
            );
          }
        }
        if (ch === "#") {
          rect(m.wall, x, y, 16, 16);
          rect("rgba(255,255,255,.15)", x + (n % 8), y + 2, 8, 3);
          rect("rgba(0,0,0,.3)", x, y + 11, 16, 5);
          if (this.id === "village") {
            // Tường bao làng: đá xếp hàng, gờ trên sáng, chân tường tối, đuốc góc
            rect("#8a7460", x, y, 16, 16);
            rect("#a68a6d", x, y, 16, 3);
            rect("#6e5947", x, y + 12, 16, 4);
            rect("rgba(60,42,28,.55)", x, y + 7, 16, 1);
            rect("rgba(60,42,28,.55)", x + (r % 2 ? 4 : 11), y + 3, 1, 4);
            rect("rgba(60,42,28,.55)", x + (r % 2 ? 11 : 4), y + 8, 1, 4);
            rect("#c9b18c", x + 2 + (n % 8), y + 4, 5, 1);
            if ((c === 1 || c === 18) && (r === 0 || r === 11)) {
              rect("#5a3a1f", x + 7, y + 6, 2, 6); // cán đuốc
              rect("#e8532f", x + 5, y + 2, 6, 5); // lửa
              rect("#ffd45a", x + 7, y + 3, 2, 3);
            }
          }
        } else if (ch !== ".") {
          rect("rgba(0,0,0,.3)", x + 1, y + 12, 14, 3);
          if (ch === "C") {
            rect("#3fc4d6", x + 4, y + 4, 3, 10);
            rect("#c4fbff", x + 8, y + 1, 3, 13);
            return;
          }
          rect("#6f6670", x + 2, y + 4, 12, 10);
          rect("#9a909c", x + 4, y + 2, 8, 4);
          const ore = {
            1: "#e07b39",
            2: "#dfe8f2",
            3: "#ffd629",
            4: "#c0c8d8",
            5: "#e8f4ff",
            6: "#7efeff",
            7: "#2b2737",
            8: "#2ecc71",
            9: "#e63950",
            0: "#975fff",
          }[ch];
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
    // Cổng Rune Gate (port từ OpenFX của Selim.py, MIT): vòng phù văn xoay,
    // lõi tối, hạt sáng xoáy vào tâm. Màu chính lấy theo từng cổng.
    for (const p of this.info.portals) {
      const x = p.c * 16 + 8,
        y = p.r * 16 + 8;
      const pulse = 1 + Math.sin(t * 3) * 0.06;
      const rx = 7 * pulse,
        ry = 10 * pulse; // cổng dọc vừa 1 ô
      const dot = (dx, dy, col, s = 1) => {
        ctx.fillStyle = col;
        ctx.fillRect(
          Math.round(x + dx - s / 2),
          Math.round(y + dy - s / 2),
          s,
          s,
        );
      };
      // hào quang + lõi tối
      ctx.globalAlpha = 0.25;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(x, y, rx + 3, ry + 3, 0, 0, 7);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#090724";
      ctx.beginPath();
      ctx.ellipse(x, y, rx * 0.82, ry * 0.82, 0, 0, 7);
      ctx.fill();
      // 2 vòng cổng
      for (const [k, col] of [
        [1, p.color],
        [0.86, "#51d9ff"],
      ]) {
        for (let i = 0; i < 40; i++) {
          const a = (i / 40) * Math.PI * 2;
          dot(Math.cos(a) * rx * k, Math.sin(a) * ry * k, col);
        }
      }
      // 12 phù văn xoay quanh cổng, cứ 3 cái là 1 sao sáng
      for (let j = 0; j < 12; j++) {
        const a = (Math.PI * 2 * j) / 12 + t * 1.5;
        const px = Math.cos(a) * rx * 0.94,
          py = Math.sin(a) * ry * 0.94;
        if (j % 3 === 0) {
          dot(px, py, "#fff", 2);
          dot(px, py - 2, "#cbf6ff");
          dot(px, py + 2, "#cbf6ff");
        } else
          for (let i = 0; i <= 3; i++)
            dot(px * (1 - i * 0.08), py * (1 - i * 0.08), "#cbf6ff");
        // vệt xoáy trong lõi
        const f = a - t * 4;
        dot(Math.cos(f) * rx * 0.6, Math.sin(f) * ry * 0.6, "#51d9ff");
      }
      // hạt sáng xoáy vào tâm + sao giữa cổng
      for (let j = 0; j < 18; j++) {
        const q = (j / 18 + t * 0.35) % 1,
          a = q * 6 + j * 2;
        dot(
          q * rx * 0.8 * Math.cos(a),
          q * ry * 0.8 * Math.sin(a),
          j % 2 ? p.color : "#975fff",
        );
      }
      const s = 2 + Math.sin(t * 5);
      dot(0, 0, "#fff", 2);
      dot(0, -s, "#cbf6ff");
      dot(0, s, "#cbf6ff");
      dot(-s, 0, "#cbf6ff");
      dot(s, 0, "#cbf6ff");
    }
  },
};
