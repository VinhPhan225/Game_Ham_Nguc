// Chỉ số, xu, túi đồ (tự lưu vào trình duyệt)
const Stats = {
  hp: 100,
  maxHp: 100,
  mp: 50,
  maxMp: 50,
  atk: 10,
  def: 0,
  lv: 1,
  exp: 0,
  coin: 30,
  copper: 0,
  iron: 0,
  gold: 0,
  silver: 0,
  platinum: 0,
  diamond: 0,
  coal: 0,
  emerald: 0,
  ruby: 0,
  amethyst: 0,
  potion: 1,
  weapon: 0,
  armor: 0,
  weaponEquipped: true,
  armorEquipped: true,
  fire: false,
  nova: false,
};
try {
  Object.assign(Stats, JSON.parse(localStorage.getItem("hang-toi")));
} catch {}
const save = () => {
  try {
    localStorage.setItem("hang-toi", JSON.stringify(Stats));
  } catch {}
};
function gainExp(n) {
  Stats.exp += n;
  while (Stats.exp >= Stats.lv * 30) {
    Stats.exp -= Stats.lv * 30;
    Stats.lv++;
    Stats.atk += 2;
    Stats.maxHp += 10;
    Stats.hp = Stats.maxHp;
    Stats.maxMp += 5;
    Stats.mp = Stats.maxMp;
  }
}
