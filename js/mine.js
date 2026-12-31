// Đập đá tìm quặng trong hang đá
const Mine = {
  hp: {},
  fill() {
    this.hp = {};
    for (let r = 2; r < 11; r += 2)
      for (let c = 5; c < 18; c += 2) {
        const n = Math.random();
        Room.set(c, r, n < .25 ? 'B' : n < .65 ? '1' : n < .9 ? '2' : '3');
      }
  },
  hit(x, y) {
    if (Room.id !== 'mine') return;
    const c = Math.floor(x / 16), r = Math.floor(y / 16), ch = (Room.map[r] || '')[c];
    if (!'B123'.includes(ch || '.')) return;
    const k = c + ',' + r;
    this.hp[k] = (this.hp[k] ?? 30) - Stats.atk;
    if (this.hp[k] > 0) return;
    const ore = { 1: 'copper', 2: 'iron', 3: 'gold' }[ch];
    if (ore) Stats[ore]++;
    Room.set(c, r, '.');
    gainExp(4); save();
  },
};
