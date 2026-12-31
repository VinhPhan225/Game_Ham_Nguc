// Đập đá tìm quặng trong hang đá
// Bảng khoáng: ký tự trên bản đồ, tên, giá bán (xu), độ cứng, tỉ lệ xuất hiện (%)
// Tỉ lệ/giá/độ cứng là số mặc định trợ lý tự đặt, chỉnh ở đây.
const ORES = [
  { ch: "7", key: "coal", name: "than đá", price: 3, hp: 20, rate: 18 },
  { ch: "1", key: "copper", name: "đồng", price: 5, hp: 30, rate: 20 },
  { ch: "2", key: "iron", name: "sắt", price: 12, hp: 40, rate: 15 },
  { ch: "4", key: "silver", name: "bạc", price: 20, hp: 45, rate: 10 },
  { ch: "3", key: "gold", name: "vàng", price: 30, hp: 55, rate: 7 },
  {
    ch: "0",
    key: "amethyst",
    name: "thạch anh tím",
    price: 45,
    hp: 60,
    rate: 4,
  },
  { ch: "5", key: "platinum", name: "bạch kim", price: 60, hp: 70, rate: 3 },
  {
    ch: "8",
    key: "emerald",
    name: "ngọc lục bảo",
    price: 80,
    hp: 80,
    rate: 1.5,
  },
  { ch: "9", key: "ruby", name: "hồng ngọc", price: 90, hp: 85, rate: 1 },
  {
    ch: "6",
    key: "diamond",
    name: "kim cương",
    price: 120,
    hp: 100,
    rate: 0.5,
  },
  // còn lại 20% là đá thường 'B' (không có quặng)
];
const Mine = {
  hp: {},
  fill() {
    this.hp = {};
    for (let r = 2; r < 11; r += 2)
      for (let c = 5; c < 18; c += 2) {
        let n = Math.random() * 100,
          ch = "B";
        for (const o of ORES) {
          if (n < o.rate) {
            ch = o.ch;
            break;
          }
          n -= o.rate;
        }
        Room.set(c, r, ch);
      }
  },
  hit(x, y) {
    if (Room.id !== "mine") return;
    const c = Math.floor(x / 16),
      r = Math.floor(y / 16),
      ch = (Room.map[r] || "")[c];
    const ore = ORES.find((o) => o.ch === ch);
    if (!ore && ch !== "B") return;
    const k = c + "," + r;
    this.hp[k] = (this.hp[k] ?? (ore ? ore.hp : 30)) - Stats.atk;
    if (this.hp[k] > 0) return;
    if (ore) Stats[ore.key]++;
    Room.set(c, r, ".");
    gainExp(ore ? 4 + Math.floor(ore.price / 20) : 4);
    save();
  },
};
