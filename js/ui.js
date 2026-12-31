// Bảng chỉ số, hội thoại, phím E / H / Esc
const UI = {
  npc: null,
  el: (id) => document.getElementById(id),
  near() {
    return NPCS.find(
      (n) =>
        n.room === Room.id &&
        Math.hypot(n.x - Player.x - 5, n.y - Player.y) < 24,
    );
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
