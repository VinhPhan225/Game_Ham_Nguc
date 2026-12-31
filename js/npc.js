// NPC trong làng và các món giao dịch
function pay(coin, need = {}) {
  if (Stats.coin < coin || Object.keys(need).some((k) => Stats[k] < need[k]))
    return false;
  Stats.coin -= coin;
  for (const k in need) Stats[k] -= need[k];
  return true;
}
const sell = (label, key, price) => ({
  label: () => `Bán hết ${label} (${price} xu/viên, có ${Stats[key]})`,
  run: () => {
    Stats.coin += Stats[key] * price;
    Stats[key] = 0;
  },
});
const NPCS = [
  {
    name: "Trưởng hang",
    room: "village",
    x: 160,
    y: 40,
    colors: { h: "#d8d8d8", H: "#fff", C: "#6a3fa0", c: "#452870" },
    items: [
      { label: () => "Bình máu: 15 xu", run: () => pay(15) && Stats.potion++ },
      {
        label: () => "Tăng 20 máu tối đa: 40 xu",
        run: () => pay(40) && ((Stats.maxHp += 20), (Stats.hp += 20)),
      },
      {
        label: () =>
          Stats.fire ? "Cầu lửa (đã có)" : "Chiêu cầu lửa (K): 50 xu",
        run: () => !Stats.fire && pay(50) && (Stats.fire = true),
      },
      {
        label: () =>
          Stats.nova ? "Vòng nổ (đã có)" : "Chiêu vòng nổ (L): 120 xu",
        run: () => !Stats.nova && pay(120) && (Stats.nova = true),
      },
    ],
  },
  {
    name: "Thợ mỏ",
    room: "mine", // thợ mỏ ở trong hang đá
    x: 40,
    y: 140,
    colors: { h: "#d9a21b", H: "#ffd45a", C: "#4a6fa5", c: "#2f4a73" },
    items: ORES.map((o) => sell(o.name, o.key, o.price)),
  },
  {
    name: "Thợ rèn hầm ngục",
    room: "village",
    x: 248,
    y: 56,
    colors: { h: "#2b2233", H: "#4a3f55", C: "#8a5a30", c: "#5a3a1f" },
    items: [
      {
        label: () =>
          `Vũ khí +${Stats.weapon + 1}: ${20 * (Stats.weapon + 1)} xu + 3 đồng (công +5)`,
        run: () =>
          pay(20 * (Stats.weapon + 1), { copper: 3 }) &&
          (Stats.weapon++, Stats.weaponEquipped && (Stats.atk += 5)),
      },
      {
        label: () =>
          `Giáp +${Stats.armor + 1}: ${25 * (Stats.armor + 1)} xu + 2 sắt (thủ +2)`,
        run: () =>
          pay(25 * (Stats.armor + 1), { iron: 2 }) &&
          (Stats.armor++, Stats.armorEquipped && (Stats.def += 2)),
      },
    ],
  },
];
function drawNPC(ctx, n) {
  // thở như nhân vật chính: thân nhún 1 pixel, chân đứng yên
  const bob = Math.floor(performance.now() / 500) % 2;
  const paint = (rows, top) =>
    rows.forEach((row, r) =>
      [...row].forEach((ch, i) => {
        if (ch === ".") return;
        ctx.fillStyle = n.colors[ch] || COLORS[ch];
        ctx.fillRect(n.x - 7 + i, n.y - 8 + top + r, 1, 1);
      }),
    );
  paint(LEGS[0], 11);
  paint(BODY.down, bob);
}
