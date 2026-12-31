// Bóng tối theo từng bản đồ
const Light = {
  cv: Object.assign(document.createElement("canvas"), {
    width: 320,
    height: 192,
  }),
  draw(ctx) {
    const dark = Room.info.dark;
    if (!dark) return;
    const g = this.cv.getContext("2d");
    const hole = (x, y, r) => {
      for (const [k, a] of [
        [1, 0.35],
        [0.75, 0.45],
        [0.5, 1],
      ]) {
        g.fillStyle = `rgba(0,0,0,${a})`;
        g.beginPath();
        g.arc(x, y, r * k, 0, 7);
        g.fill();
      }
    };
    g.globalCompositeOperation = "source-over";
    g.clearRect(0, 0, 320, 192);
    g.fillStyle = `rgba(6,5,14,${dark})`;
    g.fillRect(0, 0, 320, 192);
    g.globalCompositeOperation = "destination-out";
    hole(Player.x + 5, Player.y, 75);
    for (const p of Room.info.portals) hole(p.c * 16 + 8, p.r * 16 + 8, 34);
    for (const q of Skills.projectiles) hole(q.x, q.y, 28);
    ctx.drawImage(this.cv, 0, 0);
  },
};
