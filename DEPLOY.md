# วิธีเผยแพร่เว็บแต่งงาน Nicha & Boss

คู่มือนี้ใช้ Mac, GitHub Free และ Cloudflare Pages Free เมื่อ push ไปที่ `main` เว็บจริงจะอัปเดตที่ URL เดิม ส่วน `dev` ใช้ดูตัวอย่างก่อนเผยแพร่

**ทำข้อ 1–5 ครั้งเดียว** หลังจากนั้นใช้ข้อ 6 ทุกครั้งที่แก้เว็บ ถ้าใช้ Terminal หน้าต่างใหม่ ให้เข้าโฟลเดอร์โปรเจกต์ตามข้อ 2 ก่อน

## 1. เตรียมบัญชีและเครื่องมือ

1. สมัคร [GitHub](https://github.com/signup) และ [Cloudflare](https://dash.cloudflare.com/sign-up) ยืนยันอีเมล แล้วเข้าสู่ระบบทั้งสองเว็บ
2. เปิด Terminal บน Mac เครื่องนี้มี Git และ Homebrew แล้ว ให้ติดตั้ง GitHub CLI ด้วยคำสั่งด้านล่าง หากมี `gh` อยู่แล้วให้ข้ามบรรทัดแรก

```sh
brew install gh
gh auth login --hostname github.com --git-protocol https --web
gh auth setup-git
gh auth status
```

ทำตามข้อความใน Terminal เปิดเบราว์เซอร์ ใส่รหัสชั่วคราวที่ได้รับ แล้วอนุญาต GitHub CLI ตรวจว่า `gh auth status` แสดงบัญชีที่ต้องการใช้สร้าง repo

## 2. เตรียมหน้าแรก

เข้าโฟลเดอร์นี้ แล้วตรวจชื่อไฟล์

```sh
cd "$HOME/Documents/Portfoilio/project/wedding-website"
ls -la
```

เว็บนี้ฝัง CSS, JavaScript และรูปไว้ใน HTML ไฟล์เดียว ใช้คำสั่งต่อไปนี้ครั้งเดียวเพื่อย้ายไฟล์เข้า `public` และตั้งชื่อหน้าแรกเป็น `index.html` ถ้ามี `public/index.html` อยู่แล้ว ให้เปิดตรวจไฟล์นั้นก่อนและข้ามขั้นตอนย้าย

```sh
mkdir -p public
mv -n 'Nicha & Boss · Wedding.html' public/index.html
open public/index.html
```

**ต่อจากนี้ให้แก้ที่ `public/index.html`** ชื่อไฟล์เดิมจะหายไปหลังย้าย หากเพิ่มรูปหรือไฟล์อื่นภายหลัง ให้วางใน `public` แล้วอ้างด้วยพาธแบบ `images/photo.webp` จากหน้าแรก

## 3. ส่งขึ้น GitHub แบบ Public

สร้าง Git repository ในโฟลเดอร์โปรเจกต์และตรวจชื่อผู้บันทึกการแก้ไข

```sh
git init -b main
git config user.name
git config user.email
```

หากชื่อหรืออีเมลว่าง ให้รันสองบรรทัดนี้หลังเปลี่ยนข้อความในเครื่องหมายคำพูดเป็นข้อมูลของคุณ ใช้อีเมลที่ผูกกับ GitHub หรือที่อยู่ noreply จาก [GitHub Email settings](https://github.com/settings/emails)

```sh
git config user.name "ชื่อของคุณ"
git config user.email "your-email@example.com"
```

โปรเจกต์นี้ใช้ [ThanisonBoss/ni-boss-wedding](https://github.com/ThanisonBoss/ni-boss-wedding) แบบ Public ตรวจปลายทางด้วย `git remote -v` หากยังไม่มี `origin` ให้เพิ่มด้วยคำสั่งนี้ครั้งเดียว

```sh
git remote add origin https://github.com/ThanisonBoss/ni-boss-wedding.git
```

สำหรับ repo ว่าง ให้บันทึกเวอร์ชันแรกแล้วส่งขึ้น GitHub

```sh
git add public/index.html DEPLOY.md
git commit -m "Add Nicha and Boss wedding invitation"
git push -u origin main
```

หากบน GitHub มี `public/index.html` และ `DEPLOY.md` แล้ว แต่เครื่องนี้ยังไม่มี commit ให้เชื่อมกับประวัติบน GitHub ก่อนแก้เว็บครั้งต่อไป คำสั่งชุดนี้ใช้กับ branch `main` ที่ยังไม่มี commit ในเครื่องเท่านั้น โดยเก็บไฟล์ที่กำลังแก้ไว้

```sh
git fetch origin
git reset --mixed origin/main
git branch --set-upstream-to=origin/main main
git status
```

## 4. เชื่อม Cloudflare Pages และเผยแพร่ครั้งแรก

1. เปิด [Cloudflare Dashboard](https://dash.cloudflare.com/) เลือกบัญชี แล้วเข้า **Workers & Pages → Create application**
2. เลื่อนลงไปที่ **Get started** หรือ **Continue to Pages** เลือก **Import an existing Git repository** เพื่อเปิดใช้งาน Auto Deploy ตั้งแต่ต้น
3. เลือก **GitHub** แล้วอนุญาตให้ Cloudflare เข้าถึงเฉพาะ repo ที่เพิ่งสร้างผ่าน **Only select repositories** กด **Install & Authorize** หากระบบถาม
4. เลือก repo แล้วกด **Begin setup** ตั้งค่าตามตาราง

| ช่อง | ค่าที่ใส่ |
| --- | --- |
| Project name | `nicha-boss` หรือชื่อที่ยังว่าง |
| Production branch | `main` |
| Framework preset | `None` |
| Build command | `exit 0` |
| Build output directory | `public` |
| Root directory | เว้นว่าง ใช้โฟลเดอร์หลักของ repo |
| Environment variables | เว้นว่าง |

Cloudflare จะเผยแพร่เฉพาะไฟล์ใน `public` จึงเก็บคู่มือไว้ที่โฟลเดอร์หลักได้ **เว็บที่เผยแพร่จะเปิดให้คนทั่วไปเข้าชมได้** ให้ตรวจรายละเอียดงานก่อนกดเผยแพร่

5. กด **Save and Deploy** รอให้สถานะเป็น **Success** แล้วกด **Continue to project** หรือเปิด URL ที่ Cloudflare แสดง
6. คัดลอกโดเมนหลักของโปรเจกต์ เช่น `https://nicha-boss.pages.dev` ตามชื่อที่ได้จริง เก็บลิงก์นี้ไว้ส่งแขกและทำ QR Code ลิงก์ที่มีรหัสเวอร์ชันหรือ `dev.` ใช้สำหรับตรวจงาน

## 5. ตรวจเว็บจริงก่อนส่งแขก

- [ ] เปิดโดเมนหลักในหน้าต่างส่วนตัวและบนมือถือผ่านเครือข่ายมือถือ ดูว่าหน้าแรกเปิดได้โดยไม่ต้องล็อกอิน
- [ ] เช็กชื่อ วันอาทิตย์ที่ 17 มกราคม 2027 เวลาเริ่ม 10.00 น. และกำหนดการ
- [ ] แตะ **Open map** ตรวจว่าแผนที่พาไป Courtyard by Marriott Bangkok Suvarnabhumi Airport
- [ ] แตะ **Add to calendar** ตรวจวันและเวลา 10.00–13.00 น. ตามเวลาประเทศไทย
- [ ] ลองกรอก RSVP ด้วยข้อมูลทดสอบ แล้วกด **Send via LINE** ตรวจข้อความและเลือกแชตทดสอบ ปัจจุบันแขกต้องส่งข้อความใน LINE เอง การกดยืนยันบนเว็บเพียงอย่างเดียวยังไม่ส่งคำตอบถึงคู่บ่าวสาว

## 6. แก้เว็บและเผยแพร่รอบถัดไป

### 6.1 เปิด branch สำหรับทดลองก่อนแก้ไฟล์

ครั้งแรกให้สร้าง `dev` จาก `main`

```sh
git switch main
git pull --ff-only origin main
git switch -c dev
```

รอบต่อ ๆ ไปเมื่อมี `dev` แล้ว ใช้ชุดนี้แทน

```sh
git switch dev
git pull --ff-only origin dev
git fetch origin
git merge --ff-only origin/main
```

### 6.2 แก้และดูตัวอย่าง

แก้ `public/index.html` แล้วบันทึก เปิดตรวจบนเครื่อง จากนั้นส่งขึ้น `dev` เปลี่ยนข้อความ commit ให้ตรงกับสิ่งที่แก้

```sh
open public/index.html
git status --short
git add public/index.html
git commit -m "Update wedding schedule"
git push -u origin dev
```

ถ้าเพิ่มไฟล์รูป ให้ระบุไฟล์นั้นใน `git add` ด้วยก่อน commit เปิด **Workers & Pages → โปรเจกต์ → Deployments** เลือกรายการของ `dev` รอ **Success** แล้วเปิด **Preview** บนมือถือ หากต้องแก้เพิ่ม ให้ทำข้อ 6.2 ซ้ำ ลิงก์ Preview เปิดให้คนทั่วไปเข้าถึงได้โดยค่าเริ่มต้น

### 6.3 ส่งเวอร์ชันที่ตรวจแล้วขึ้นเว็บจริง

เมื่อพอใจกับตัวอย่างแล้ว ให้รันทีละบรรทัด หากคำสั่งใดแจ้งข้อผิดพลาด ให้หยุดตรวจที่บรรทัดนั้นก่อน

```sh
git switch main
git pull --ff-only origin main
git merge --ff-only dev
git push origin main
git log -1 --oneline
```

เปิด **Deployments** ตรวจรายการ **Production** ของ `main` ว่ารหัส commit ตรงกับผลบรรทัดสุดท้ายและสถานะเป็น **Success** จากนั้นเปิดโดเมนหลักเดิมเพื่อตรวจจุดที่แก้ QR Code เดิมยังใช้ได้

## 7. ถ้าติดปัญหา

| อาการ | วิธีตรวจ |
| --- | --- |
| Cloudflare หา repo ไม่เจอ | เปิด [GitHub Applications](https://github.com/settings/installations) เลือกแอป Cloudflare → Configure แล้วเพิ่มสิทธิ์ให้ repo นี้ |
| ไม่มี `main` ให้เลือก | ตรวจบน GitHub ว่าข้อ 3 ส่ง commit แรกขึ้นสำเร็จแล้ว |
| หน้าแรกขึ้น 404 | ตรวจตัวพิมพ์เล็กใน `public/index.html` และตั้ง Build output directory เป็น `public` โดยเว้น Root directory ว่าง |
| ยังเห็นหน้าเก่า | ตรวจว่าเปิดโดเมนหลัก ดู commit ล่าสุดที่ Production และตรวจว่าได้ push `main` แล้ว ถ้าตรงกันให้ลองเปิดในหน้าต่างส่วนตัว |
| Git แจ้งว่า fast-forward ไม่ได้ | ใช้ `git log --oneline --graph --all -12` ดูว่า branch ไหนมีการแก้เพิ่ม แก้ความต่างและตรวจ Preview อีกครั้งก่อนเผยแพร่ |

### ย้อนเว็บจริงกรณีเร่งด่วน

เข้า **Workers & Pages → โปรเจกต์ → Deployments → All deployments** เลือกเวอร์ชัน Production ก่อนหน้าที่เคยสำเร็จ กด **⋯ → Rollback to this deployment** แล้วยืนยัน ตรวจโดเมนหลักทันที

การย้อนบน Cloudflare มีผลกับเว็บที่ให้บริการ ส่วน GitHub ยังเก็บโค้ดล่าสุดไว้ ให้แก้ต้นเหตุบน `dev` แล้วทำข้อ 6 ต่อให้ครบก่อนเผยแพร่ครั้งถัดไป

## เอกสารอ้างอิง

- [ติดตั้ง GitHub CLI](https://cli.github.com/) · [เข้าสู่ระบบ](https://cli.github.com/manual/gh_auth_login) · [สร้าง repo จากโฟลเดอร์ในเครื่อง](https://cli.github.com/manual/gh_repo_create)
- [เชื่อม Git กับ Cloudflare Pages](https://developers.cloudflare.com/pages/get-started/git-integration/) · [ตั้งค่าเว็บ HTML](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/)
- [ตรวจ Preview](https://developers.cloudflare.com/pages/configuration/preview-deployments/) · [ย้อนเวอร์ชัน](https://developers.cloudflare.com/pages/configuration/rollbacks/)
