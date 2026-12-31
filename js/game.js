// Vòng lặp chính
const ctx = document.getElementById("game").getContext("2d");
let last = performance.now();
Room.load("village");

function loop(now) {
  const dt = Math.min((now - last) / 1000, 0.05),
    t = now / 1000;
  last = now;

  if (!UI.npc && !UI.bagOpen) {
    Player.update(dt);
    if (Input.down("KeyK")) Skills.fire(Player);
    if (Input.down("KeyL")) Skills.nova(Player);
    Stats.mp = Math.min(Stats.maxMp, Stats.mp + 5 * dt); // hồi mana 5/giây
    Skills.update(dt);
    Monsters.update(dt);
    const p = Room.info.portals.find(
      (p) =>
        Math.hypot(p.c * 16 + 8 - Player.x - 5, p.r * 16 + 8 - Player.y - 4) <
        9,
    );
    if (p) {
      Room.load(p.to);
      save();
    }
    if (Stats.hp <= 0) {
      // gục ngã: về làng, mất 20% xu
      Stats.hp = Stats.maxHp;
      Stats.coin = Math.floor(Stats.coin * 0.8);
      Room.load("village");
      save();
    }
  }

  Room.draw(ctx, t);
  NPCS.filter((n) => n.room === Room.id).forEach((n) => drawNPC(ctx, n));
  Monsters.draw(ctx);
  Skills.draw(ctx);
  Player.draw(ctx);
  Light.draw(ctx);
  UI.hud();
  UI.bars();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
