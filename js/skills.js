// Chiêu: J chém/đập đá (miễn phí), K cầu lửa, L vòng nổ, Space lướt
const Skills = {
  projectiles: [],
  slash: null,
  cooldown: { dash: 0, hit: 0, fire: 0, nova: 0 },
  ready(k, time) {
    if (this.cooldown[k] > 0) return false;
    this.cooldown[k] = time;
    return true;
  },
  dash(p) {
    if (this.ready("dash", CONFIG.dashCooldown)) p.dashLeft = CONFIG.dashTime;
  },
  hit(p) {
    if (!this.ready("hit", 0.35)) return;
    const [dx, dy] = p.dirVector(),
      x = p.x + 5 + dx * 12,
      y = p.y + 2 + dy * 12;
    this.slash = { x, y, t: 0.12 };
    Monsters.damage(x, y, 14, Stats.atk);
    Mine.hit(x, y);
  },
  fire(p) {
    if (!Stats.fire || Stats.mp < 10 || !this.ready("fire", 0.6)) return;
    Stats.mp -= 10;
    const [dx, dy] = p.dirVector();
    this.projectiles.push({ x: p.x + 5, y: p.y + 1, dx, dy });
  },
  nova(p) {
    if (!Stats.nova || Stats.mp < 25 || !this.ready("nova", 3)) return;
    Stats.mp -= 25;
    this.slash = { x: p.x + 5, y: p.y, t: 0.25, r: 44 };
    Monsters.damage(p.x + 5, p.y, 44, Stats.atk * 2);
  },
  update(dt) {
    for (const k in this.cooldown) this.cooldown[k] -= dt;
    if (this.slash && (this.slash.t -= dt) <= 0) this.slash = null;
    this.projectiles = this.projectiles.filter((q) => {
      q.x += q.dx * CONFIG.fireSpeed * dt;
      q.y += q.dy * CONFIG.fireSpeed * dt;
      return (
        !Monsters.damage(q.x, q.y, 9, Stats.atk * 1.5) &&
        !Room.isSolid(q.x, q.y)
      );
    });
  },
  draw(ctx) {
    for (const q of this.projectiles) {
      ctx.fillStyle = "#e8532f";
      ctx.fillRect(q.x - 3, q.y - 3, 6, 6);
      ctx.fillStyle = "#ffd45a";
      ctx.fillRect(q.x - 1, q.y - 1, 3, 3);
    }
    const s = this.slash;
    if (s) {
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r || 8, 0, 7);
      ctx.stroke();
    }
  },
};
