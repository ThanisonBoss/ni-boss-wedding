# วิธีเผยแพร่เว็บแต่งงาน Ni & Boss

**ถ้าใช้ Cloudflare Workers อยู่แล้ว** ให้ข้ามไปข้อ 4.1 ใช้ Worker เดิมและโดเมนเดิมได้ ข้อ 1–4 เป็นวิธีตั้งค่า Pages สำหรับโปรเจกต์ใหม่เท่านั้น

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
git add public/index.html functions/api/rsvp.js apps-script/Code.gs tests/rsvp.test.mjs DEPLOY.md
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
| Environment variables | ตั้งค่า RSVP ตามข้อ 4.1 ก่อนเปิดรับคำตอบ |

Cloudflare จะเผยแพร่เฉพาะไฟล์ใน `public` จึงเก็บคู่มือไว้ที่โฟลเดอร์หลักได้ **เว็บที่เผยแพร่จะเปิดให้คนทั่วไปเข้าชมได้** ให้ตรวจรายละเอียดงานก่อนกดเผยแพร่

5. กด **Save and Deploy** รอให้สถานะเป็น **Success** แล้วกด **Continue to project** หรือเปิด URL ที่ Cloudflare แสดง
6. คัดลอกโดเมนหลักของโปรเจกต์ เช่น `https://nicha-boss.pages.dev` ตามชื่อที่ได้จริง เก็บลิงก์นี้ไว้ส่งแขกและทำ QR Code ลิงก์ที่มีรหัสเวอร์ชันหรือ `dev.` ใช้สำหรับตรวจงาน

## 4.1 เปิดรับ RSVP ผ่าน Google Sheets

ถ้ามีเว็บบน Cloudflare Pages แล้ว เริ่มตรงนี้ได้เลย ทำบนบัญชีของเจ้าของงานก่อนส่งลิงก์ให้แขก

### สร้างชีตและรหัสลับ

1. เปิด [Google Apps Script](https://script.google.com/home) เลือก **New project** ตั้งชื่อ `Ni & Boss RSVP` แล้วแทนที่เนื้อหาใน `Code.gs` ด้วยโค้ดทั้งหมดจาก [apps-script/Code.gs](apps-script/Code.gs) บน Mac ใช้ `pbcopy < apps-script/Code.gs` จากโฟลเดอร์โปรเจกต์แล้วกด ⌘V ในตัวแก้ไขได้เลย
2. กด Save เลือกฟังก์ชัน **setup** แล้วกด **Run** ตรวจสิทธิ์และอนุญาตให้สคริปต์จัดการชีตในบัญชีนี้ เปิดลิงก์ที่ปรากฏใน **Execution log** รันซ้ำในโปรเจกต์เดิมจะได้ลิงก์เดิม
3. ตรวจว่าชีตมีแท็บ **สรุป** และ **RSVP** ตั้งค่า Share เป็น **Restricted** ให้เฉพาะผู้จัดงานเข้าถึง คงชื่อแท็บและลำดับคอลัมน์เดิมไว้ คอลัมน์ F ที่ซ่อนไว้เก็บรหัสป้องกันการบันทึกซ้ำ
4. ใน Apps Script เปิด **Project Settings → Script properties** จะเห็น `SHEET_ID` และ `RSVP_SECRET` ใช้เฉพาะค่า `RSVP_SECRET` ใน Cloudflare ด้านล่าง อย่าแชร์รหัสนี้ในแชตหรือใส่ใน GitHub

### เปิดใช้งานตัวรับข้อมูล

1. เลือก **Deploy → New deployment → Web app** ตั้ง **Execute as** เป็น **Me** และ **Who has access** เป็น **Anyone** เพื่อให้ Cloudflare ส่งข้อมูลได้โดยแขกไม่ต้องลงชื่อเข้าใช้ Google สคริปต์ตรวจรหัสลับก่อนเขียนข้อมูลและไม่มีฟังก์ชันอ่านรายชื่อให้แขก
2. กด **Deploy** คัดลอก **Web app URL** ที่ลงท้ายด้วย `/exec` เป็นค่า `RSVP_URL` หากบัญชีองค์กรไม่มีตัวเลือก Anyone ให้ใช้บัญชีที่อนุญาตหรือสอบถามผู้ดูแล การเปิด URL ตรงในเบราว์เซอร์ทดสอบการบันทึกไม่ได้เพราะตัวรับใช้ POST
3. ถ้าแก้ Code.gs ภายหลัง ให้ไปที่ **Deploy → Manage deployments → Edit → New version → Deploy** เพื่อใช้ URL เดิม

### เชื่อม Cloudflare Workers ที่เดิมมีเฉพาะ static assets

ถ้าพบ “Variables cannot be added to a Worker that only has static assets” ต้อง deploy เวอร์ชันที่มี Worker script ก่อนเพิ่ม Secret ระบบ RSVP จะยังบันทึกไม่ได้จนกว่าจะตั้งค่าครบ

1. เปิด **Workers & Pages → Worker เดิม → Settings → Build** ตรวจ repo และ Production branch ให้ตรงกับสาขาที่จะเผยแพร่ ตรวจว่า `name` ใน [wrangler.jsonc](wrangler.jsonc) ตรงกับชื่อ Worker เดิม
2. ใช้ราก repo เป็น Root directory เว้น Build command ว่าง ใช้ Deploy command เป็น `npx wrangler deploy` ให้ Wrangler อ่านทั้ง `worker/index.js` และ `public` จากไฟล์ตั้งค่า
3. รวมไฟล์ `.gitignore`, `wrangler.jsonc` และ `worker/index.js` ด้วยเมื่อ commit ตามตัวอย่างด้านล่าง เผยแพร่ไปยัง Production branch ที่ตรวจไว้ รอให้ Deployments แสดงเวอร์ชันใหม่สำเร็จ การกด Retry บน commit เก่าจะยังไม่มี Worker script
4. เปิด **Settings → Variables and Secrets → Add** เลือกชนิด **Secret** ใส่สองค่าตามตารางด้านล่าง กด **Deploy** แล้วทดสอบตามหัวข้อ “ตรวจการบันทึก” ใช้ Runtime secrets เท่านั้น
5. หาก Worker เดิมไม่ได้เชื่อม Git ใช้ `npx wrangler login` และ `npx wrangler whoami` เพื่อตรวจบัญชีและชื่อ Worker ก่อนรัน `npx wrangler deploy` จากราก repo จากนั้นทำขั้นตอนที่ 4

ดู [การใช้ Worker script กับ static assets](https://developers.cloudflare.com/workers/static-assets/routing/worker-script/) และ [การเพิ่ม Secret](https://developers.cloudflare.com/workers/configuration/secrets/)

### สำหรับ Cloudflare Pages เท่านั้น

หากเลือก Pages ให้แยกไฟล์ตั้งค่า Workers โดยเปลี่ยนชื่อ `wrangler.jsonc` เป็น `wrangler.worker.jsonc` ก่อนส่งขึ้น Pages เพื่อให้ Pages ใช้การตั้งค่าจาก Dashboard

เปิด **Workers & Pages → โปรเจกต์เว็บ → Settings → Variables and Secrets** เลือก **Production** เพิ่มสองค่าด้านล่างแบบ **Secret** แล้วบันทึก

### ค่า Secret สำหรับ Worker หรือ Pages

| ชื่อ | ค่าจาก Apps Script |
| --- | --- |
| `RSVP_URL` | Web app URL ที่ลงท้ายด้วย `/exec` |
| `RSVP_SECRET` | รหัสจาก Script properties ทั้งหมด |

สำหรับ Pages ให้ตั้งค่าก่อน deploy เวอร์ชันใหม่ หรือสั่ง deploy อีกครั้งหลังเพิ่มค่า ให้ใช้ Preview กับโค้ดที่ไว้ใจได้เท่านั้น ถ้าจะทดสอบแยกจากงานจริง ให้ทำซ้ำในโปรเจกต์ Apps Script ใหม่แล้วนำค่าคู่นั้นไปใส่เฉพาะ **Preview**

Cloudflare ใช้ [functions/api/rsvp.js](functions/api/rsvp.js) ที่ระดับรากของ repo รับคำตอบจาก `public/index.html` และส่งต่อไปยัง Google เมื่อแก้บนสาขา `improvement` ให้รวมไฟล์เหล่านี้ในการเผยแพร่ผ่าน Git

```sh
git add .gitignore worker/index.js wrangler*.jsonc public/index.html functions/api/rsvp.js apps-script/Code.gs tests/rsvp.test.mjs DEPLOY.md
git commit -m "Save wedding RSVPs to Google Sheets"
git push -u origin improvement
```

ตรวจ Preview ของ `improvement` แล้วใช้ข้อ 6.3 โดยแทน `dev` ด้วย `improvement` เปิดไฟล์ HTML โดยตรงได้เฉพาะดูหน้าตา การบันทึกต้องผ่าน Worker หรือ Pages Functions ทดสอบโค้ดจำลองโดยไม่เขียนลงชีตด้วย `node --test tests/rsvp.test.mjs` บน Node.js 22.18 ขึ้นไป

### ตรวจการบันทึก

- กรอกชื่อ TEST ผู้ใหญ่ 2 เด็ก 1 ผ่านเว็บที่ deploy แล้ว กดยืนยันครั้งเดียว ตรวจว่าขึ้นคำขอบคุณและมีเพียงหนึ่งแถวใน RSVP ยอดในสรุปต้องเพิ่ม 3 คน จากนั้นลบแถว TEST ทั้งแถว
- หากบันทึกไม่ได้ ให้ตรวจคำขอ `/api/rsvp` ใน Network ของเบราว์เซอร์ รหัส 404 ให้ตรวจตำแหน่งโฟลเดอร์ functions รหัส 503 ให้ตรวจค่า Secret ของ environment ที่เปิดอยู่ รหัส 502 ให้ตรวจ URL สิทธิ์ Web app รหัสลับและเมนู Executions ใน Apps Script
- หากเครือข่ายหลุด ให้ลองอีกครั้งในหน้าเดิมโดยคงข้อมูลเดิม ระบบใช้รหัสเดิมเพื่อป้องกันแถวซ้ำ การรีเฟรชหรือเปลี่ยนข้อมูลแล้วส่งใหม่จะสร้างคำตอบใหม่ ควรตรวจรายการซ้ำก่อนสรุปยอด เว็บเปิดรับคำตอบสาธารณะ ใครที่มีลิงก์ก็กรอกได้

ดูรายละเอียดใน [คู่มือ Web apps ของ Google](https://developers.google.com/apps-script/guides/web) และ [คู่มือ Secrets ของ Cloudflare Pages](https://developers.cloudflare.com/pages/functions/bindings/)

## 5. ตรวจเว็บจริงก่อนส่งแขก

- [ ] เปิดโดเมนหลักในหน้าต่างส่วนตัวและบนมือถือผ่านเครือข่ายมือถือ ดูว่าหน้าแรกเปิดได้โดยไม่ต้องล็อกอิน
- [ ] เช็กชื่อ วันอาทิตย์ที่ 17 มกราคม 2027 เวลาเริ่ม 09.30 น. และกำหนดการ
- [ ] แตะ **Open map** ตรวจว่าแผนที่พาไป Courtyard by Marriott Bangkok Suvarnabhumi Airport
- [ ] แตะ **Add to calendar** ตรวจวันและเวลา 09.30–14.00 น. ตามเวลาประเทศไทย
- [ ] ตรวจการบันทึก RSVP บนเว็บจริงตามข้อ 4.1 แล้วลบรายการทดสอบ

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
