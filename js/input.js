// Đọc bàn phím (dùng e.code nên không bị ảnh hưởng bởi bộ gõ tiếng Việt)
const Input = {
  keys: {},
  down(...codes) { return codes.some(c => this.keys[c]); },
};
addEventListener('keydown', e => {
  Input.keys[e.code] = true;
  if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
});
addEventListener('keyup', e => { Input.keys[e.code] = false; });
addEventListener('blur', () => { Input.keys = {}; });
