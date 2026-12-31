// Bảng chỉ số, hội thoại, phím E / H / Esc
const UI = {
  npc: null,
  bagOpen: false,
  bagSel: null,
  el: (id) => document.getElementById(id),
  near() {
    return NPCS.find(
      (n) =>
        n.room === Room.id &&
        Math.hypot(n.x - Player.x - 5, n.y - Player.y) < 24,
    );
  },
  bars() {
    const s = Stats;
    this.el("hpFill").style.width = Math.max(0, (s.hp / s.maxHp) * 100) + "%";
    this.el("mpFill").style.width = Math.max(0, (s.mp / s.maxMp) * 100) + "%";
    this.el("hpText").textContent = `Máu ${Math.ceil(s.hp)}/${s.maxHp}`;
    this.el("mpText").textContent = `Mana ${Math.floor(s.mp)}/${s.maxMp}`;
    const box = this.el("statBox");
    if (!box.hidden)
      box.textContent =
        `Cấp ${s.lv}  (kinh nghiệm ${s.exp}/${s.lv * 30})\n` +
        `Máu ${Math.ceil(s.hp)}/${s.maxHp} · Mana ${Math.floor(s.mp)}/${s.maxMp}\n` +
        `Công ${s.atk} · Thủ ${s.def} · Xu ${s.coin}\n` +
        `Vũ khí +${s.weapon} · Giáp +${s.armor} · Bình máu ${s.potion}\n` +
        `Chiêu: chém J · lướt Space` +
        (s.fire ? " · cầu lửa K (10 mana)" : "") +
        (s.nova ? " · vòng nổ L (25 mana)" : "");
  },
  hud() {
    const s = Stats,
      n = this.near();
    const text =
      `${Room.info.name} | Máu ${Math.ceil(s.hp)}/${s.maxHp} | Xu ${s.coin} | Cấp ${s.lv} (${s.exp}/${s.lv * 30}) | Công ${s.atk} | Thủ ${s.def}` +
      ` | Than ${s.coal} · Đồng ${s.copper} · Sắt ${s.iron} · Bạc ${s.silver} · Vàng ${s.gold}` +
      ` · Thạch anh ${s.amethyst} · Bạch kim ${s.platinum} · Lục bảo ${s.emerald} · Hồng ngọc ${s.ruby} · Kim cương ${s.diamond} | Bình máu ${s.potion}`;
    if (this.el("hud").textContent !== text) this.el("hud").textContent = text;
    const hint = n ? `Nhấn E để nói chuyện với ${n.name}` : "";
    if (this.el("hint").textContent !== hint)
      this.el("hint").textContent = hint;
  },
  open(n) {
    this.npc = n;
    Input.keys = {};
    const box = this.el("dialog");
    box.hidden = false;
    box.innerHTML = `<b>${n.name}</b>`;
    const add = (text, fn) => {
      const b = document.createElement("button");
      b.textContent = text;
      b.onclick = fn;
      box.append(b);
    };
    n.items.forEach((it, i) =>
      add(`${i + 1}. ${it.label()}`, () => this.choose(i)),
    );
    add("Esc. Tạm biệt", () => this.close());
  },
  choose(i) {
    const it = this.npc.items[i];
    if (!it) return;
    it.run();
    save();
    this.open(this.npc);
  },
  close() {
    this.npc = null;
    this.el("dialog").hidden = true;
    document.activeElement.blur();
  },
};
addEventListener("keydown", (e) => {
  if (e.repeat) return;
  if (UI.npc) {
    if (e.code === "Escape" || e.code === "KeyE") UI.close();
    else if (/^(Digit|Numpad)\d$/.test(e.code)) UI.choose(e.code.slice(-1) - 1);
  } else if (e.code === "KeyE") {
    const n = UI.near();
    if (n) UI.open(n);
  } else if (e.code === "KeyH" && Stats.potion > 0 && Stats.hp < Stats.maxHp) {
    Stats.potion--;
    Stats.hp = Math.min(Stats.maxHp, Stats.hp + 50);
    save();
  }
});

// Ảnh nhân vật cạnh thanh máu/mana (vẽ từ sprite trong player.js, phóng 3 lần)
(() => {
  const g = document.getElementById("portrait").getContext("2d");
  const paint = (rows, top) =>
    rows.forEach((row, r) =>
      [...row].forEach((c, i) => {
        if (c === ".") return;
        g.fillStyle = COLORS[c];
        g.fillRect(i * 3, (top + r) * 3, 3, 3);
      }),
    );
  paint(LEGS[0], 11);
  paint(BODY.down, 0);
  const toggle = () => {
    const box = document.getElementById("statBox");
    box.hidden = !box.hidden;
    UI.bars();
  };
  document.getElementById("portrait").onclick = toggle;
  document.getElementById("statBox").onclick = toggle;
})();

// ===== Túi đồ: toàn bộ đồ quy về vật phẩm =====
// Mỗi vật phẩm: icon, tên, số lượng, mô tả, nút hành động (trang bị/tháo/dùng)
UI.items = function () {
  const s = Stats,
    list = [];
  list.push({
    id: "weapon",
    icon: "🗡️",
    name: `Kiếm hầm ngục +${s.weapon}`,
    count: 1,
    equipped: s.weaponEquipped,
    desc: `Vũ khí. Công +${s.weapon * 5} khi trang bị. Cường hóa ở Thợ rèn.`,
    action: s.weaponEquipped ? "Tháo ra" : "Trang bị",
    run: () => {
      s.weaponEquipped = !s.weaponEquipped;
      s.atk += s.weaponEquipped ? s.weapon * 5 : -s.weapon * 5;
    },
  });
  list.push({
    id: "armor",
    icon: "🛡️",
    name: `Giáp hầm ngục +${s.armor}`,
    count: 1,
    equipped: s.armorEquipped,
    desc: `Giáp. Thủ +${s.armor * 2} khi trang bị. Cường hóa ở Thợ rèn.`,
    action: s.armorEquipped ? "Tháo ra" : "Trang bị",
    run: () => {
      s.armorEquipped = !s.armorEquipped;
      s.def += s.armorEquipped ? s.armor * 2 : -s.armor * 2;
    },
  });
  if (s.potion > 0)
    list.push({
      id: "potion",
      icon: "🧪",
      name: "Bình máu",
      count: s.potion,
      desc: "Uống hồi 50 máu (phím H). Mua ở Trưởng hang 15 xu.",
      action: "Uống ngay",
      run: () => {
        if (s.hp < s.maxHp) {
          s.potion--;
          s.hp = Math.min(s.maxHp, s.hp + 50);
        }
      },
    });
  if (s.fire)
    list.push({
      id: "fire",
      icon: "🔥",
      name: "Sách cầu lửa",
      count: 1,
      desc: "Chiêu K: bắn cầu lửa, tốn 10 mana.",
      action: null,
    });
  if (s.nova)
    list.push({
      id: "nova",
      icon: "💥",
      name: "Sách vòng nổ",
      count: 1,
      desc: "Chiêu L: nổ quanh người, tốn 25 mana.",
      action: null,
    });
  const oreIcon = {
    coal: "⬛",
    copper: "🟠",
    iron: "⚪",
    silver: "🔘",
    gold: "🟡",
    amethyst: "🟣",
    platinum: "💠",
    emerald: "🟢",
    ruby: "🔴",
    diamond: "💎",
  };
  for (const o of ORES)
    if (s[o.key] > 0)
      list.push({
        id: o.key,
        icon: oreIcon[o.key],
        name: `Quặng ${o.name}`,
        count: s[o.key],
        desc: `Khoáng đào ở hang đá. Bán cho Thợ mỏ ${o.price} xu/viên.`,
        action: null,
      });
  return list;
};
UI.renderBag = function () {
  const grid = this.el("bagGrid"),
    detail = this.el("bagDetail");
  grid.innerHTML = "";
  const items = this.items();
  if (!items.length) detail.textContent = "Túi trống.";
  for (const it of items) {
    const d = document.createElement("div");
    d.className = "bagItem" + (this.bagSel === it.id ? " sel" : "");
    d.innerHTML =
      `<span class="icon">${it.icon}</span>${it.name}` +
      (it.count > 1 ? `<br>×${it.count}` : "") +
      (it.equipped ? '<br><span class="eq">Đang trang bị</span>' : "");
    d.onclick = () => {
      this.bagSel = it.id;
      this.renderBag();
    };
    grid.append(d);
    if (this.bagSel === it.id) {
      detail.innerHTML = `<b>${it.icon} ${it.name}</b> — ${it.desc} `;
      if (it.action) {
        const b = document.createElement("button");
        b.textContent = it.action;
        b.onclick = () => {
          it.run();
          save();
          this.renderBag();
          this.bars();
        };
        detail.append(b);
      }
    }
  }
};
UI.toggleBag = function (open) {
  this.bagOpen = open ?? !this.bagOpen;
  this.el("bagPanel").hidden = !this.bagOpen;
  if (this.bagOpen) {
    Input.keys = {};
    this.renderBag();
  }
};
document.getElementById("bagBtn").onclick = () => UI.toggleBag();
document.getElementById("bagClose").onclick = () => UI.toggleBag(false);
addEventListener("keydown", (e) => {
  if (e.code === "KeyB" && !e.repeat && !UI.npc) UI.toggleBag();
  else if (e.code === "Escape" && UI.bagOpen) UI.toggleBag(false);
});
