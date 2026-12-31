// Quái trong hầm ngục
const Monsters = {
  list: [], safe: 0,
  spawn(n) {
    this.list = [];
    this.safe = 1;
    while (this.list.length < n) {
      const x = 100 + Math.random() * 200, y = 40 + Math.random() * 130;
      if (!Room.blocked(x - 5, y - 5, 10, 10)) this.list.push({ x, y, hp: 30, flash: 0 });
    }
  },
  damage(x, y, range, dmg) {
    let hit = false;
    for (const m of this.list) {
      if (Math.hypot(m.x - x, m.y - y) > range) continue;
      hit = true; m.hp -= dmg; m.flash = .15;
      if (m.hp <= 0) { Stats.coin += 8; gainExp(12); save(); }
    }
    this.list = this.list.filter(m => m.hp > 0);
    return hit;
  },
  update(dt) {
    this.safe -= dt;
    for (const m of this.list) {
      m.flash -= dt;
      const dx = Player.x + 5 - m.x, dy = Player.y + 4 - m.y, d = Math.hypot(dx, dy) || 1;
      const mx = dx / d * 28 * dt, my = dy / d * 28 * dt;
      if (!Room.blocked(m.x + mx - 5, m.y - 5, 10, 10)) m.x += mx;
      if (!Room.blocked(m.x - 5, m.y + my - 5, 10, 10)) m.y += my;
      if (d < 10 && this.safe <= 0) { this.safe = .8; Stats.hp -= Math.max(1, 12 - Stats.def); }
    }
    if (Room.id === 'dungeon' && !this.list.length) this.spawn(6);
  },
  draw(ctx) {
    for (const m of this.list) {
      const x = Math.round(m.x), y = Math.round(m.y);
      ctx.fillStyle = m.flash > 0 ? '#fff' : '#6fce4a';
      ctx.fillRect(x - 6, y - 2, 12, 7); ctx.fillRect(x - 4, y - 5, 8, 3);
      ctx.fillStyle = '#120e18'; ctx.fillRect(x - 3, y - 1, 2, 2); ctx.fillRect(x + 2, y - 1, 2, 2);
      ctx.fillStyle = '#e8532f'; ctx.fillRect(x - 6, y - 9, Math.max(0, m.hp) * .4, 2);
    }
  },
};
