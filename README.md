# Hang tối

Game 2D top-down phong cách pixel, viết bằng HTML, CSS, JavaScript thuần (không cần cài đặt).

## Cách chạy

Giải nén, mở `index.html` bằng trình duyệt trên máy tính.

## Điều khiển

| Phím           | Hành động   |
| -------------- | ----------- |
| WASD / mũi tên | Di chuyển   |
| Space          | Lướt        |
| J              | Bắn cầu lửa |

## Cấu trúc file

| File            | Nội dung                                   |
| --------------- | ------------------------------------------ |
| `index.html`    | Canvas 320×192, nạp các script theo thứ tự |
| `css/style.css` | Giao diện, phóng to giữ nét pixel          |
| `js/config.js`  | Tốc độ, thời gian hồi chiêu                |
| `js/input.js`   | Bàn phím                                   |
| `js/room.js`    | Bản đồ phòng, vật cản, vẽ phòng            |
| `js/skills.js`  | Lướt, cầu lửa                              |
| `js/player.js`  | Sprite, hoạt ảnh đi, va chạm               |
| `js/light.js`   | Bóng tối, đuốc, ánh sáng                   |
| `js/game.js`    | Vòng lặp chính                             |

## Đã làm

- [x] Phòng 20×12 ô, có tường và măng đá
- [x] Nhân vật đi 4 hướng (đi chéo không nhanh hơn), có hoạt ảnh bước chân
- [x] Va chạm với tường , măng đá và nước
- [x] Chiêu lướt và cầu lửa (cầu lửa mất khi chạm vật cản)
- [x] Chia file theo chức năng

- [x] Đổi cảnh thành hang tối: vách đá, thạch nhũ, pha lê, vũng nước, đuốc
- [x] Nhân vật mới: mũ trùm, áo choàng, viền đen, hoạt ảnh thở

## Chưa làm

- [ ] Chạy thử trên trình duyệt
- [ ] Nút cảm ứng cho điện thoại

## Ý tưởng tiếp theo

Quái vật, máu, nhiều phòng và cửa, âm thanh.

## Cách mở rộng

- Sửa phòng: đổi `Room.map` (`#` tường, `.` sàn, `B` măng đá, `C` pha lê, `W` nước), giữ 20 cột × 12 hàng.
- Thêm chiêu: viết hàm mới trong `skills.js`, thêm hồi chiêu vào `cooldown`, gán phím trong `Player.update`.

## Bản cập nhật làng hang

- Làng sáng, 3 NPC: Trưởng hang (đồ, chiêu), Thợ mỏ (mua quặng), Thợ rèn (cường hóa).
- Cổng tím: hầm ngục đánh quái. Cổng xanh: hang đá đào quặng.
- Xu, cấp, chỉ số tự lưu trong trình duyệt.
- File mới: `stats.js`, `monsters.js`, `mine.js`, `npc.js`, `ui.js`.

## Quy trình Git: thử ở nhánh `test`, ổn mới vào `main`

Tạo nhánh test (chỉ lần đầu):

```powershell
git switch main
git switch -c test
```

Sửa code và đẩy lên nhánh test:

```powershell
git add .
git commit -m "Thu tinh nang moi"
git push -u origin test   # lần sau chỉ cần: git push
```

Test ổn thì gộp vào main:

```powershell
git switch main
git pull
git merge test
git push
```

Làm tính năng tiếp theo:

```powershell
git switch test
git merge main
```

Bỏ hẳn bản test bị hỏng (mất mọi thay đổi chưa gộp; commit trên `test` trước):

```powershell
git switch main
git branch -D test
git push origin --delete test   # nếu đã đẩy lên GitHub
```

Kiểm tra: `git branch` (nhánh hiện tại có dấu `*`), `git status`, `git log --oneline`.

## Quay lại bản cũ

```powershell
git log --oneline                    # lấy mã commit
git switch --detach <mã>             # chỉ chạy thử, xong: git switch main
git revert HEAD --no-edit            # hủy commit mới nhất
git restore --source=<mã> -- .       # đưa file về bản đó, rồi add và commit
```
