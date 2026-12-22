# PAIN AUTH SERVER — LOCAL BACKUP

painxtools.dpdns.org সাইটের Cloudflare Worker কোড এবং লোকাল প্রিভিউ সেটআপ।

## আসল ফাইল

- `worker.js` — চালু (active) worker। `wrangler.toml`-এর `main`-এ এটাই সেট করা আছে।
- `wrangler.toml` — Worker config (D1, KV, cron)।
- `*_HTML.js` — পেজের HTML টেমপ্লেট (`HOME_HTML.js`, `USER_HTML.js`, `HTML_PAGE.js` ইত্যাদি)।
- `local_schema.sql` — লোকাল D1 ডাটাবেসের table schema (শুধু প্রিভিউর জন্য)।
- `.dev.vars` — লোকাল admin পাসওয়ার্ড (`ADMIN_PASSWORD=localadmin123`)। ডিপ্লয়ে যায় না।
- `archive/` — পুরোনো/ভাঙা কপি, পুরোনো `.bak`, ট্রান্সলেশন স্ক্রিপ্ট আর স্ক্র্যাচ ফাইল। সাইট চালাতে দরকার নেই।

## লোকাল প্রিভিউ

Git Bash-এ:

    export PATH="/d/tools/nodeportable/node-v22.11.0-win-x64:$PATH"
    cd painxtools-site
    wrangler d1 execute pain-auth --local --file local_schema.sql
    wrangler dev --ip 127.0.0.1 --port 8787 --local

- হোমপেজ: http://127.0.0.1:8787/
- Admin: http://127.0.0.1:8787/pain-admin (পাসওয়ার্ড: `localadmin123`)
- `wrangler d1 execute` চালানোর আগে dev সার্ভার বন্ধ করুন (নইলে DB busy হয়)।
- লোকাল DB নতুন করে শুরু করতে `.wrangler/` ফোল্ডার মুছে আবার schema কমান্ড চালান।
- রেজিস্ট্রেশন টেস্ট করতে নিচের "লোকালি রেজিস্ট্রেশন টেস্ট" সেকশন দেখুন।

## লোকালি রেজিস্ট্রেশন টেস্ট (Gmail ভেরিফিকেশন)

`.dev.vars`-এ ডিফল্টভাবে টেস্ট মেইল মোড দেওয়া আছে:

    MAIL_API_KEY=local-dev
    MAIL_FROM=dev@pain.local
    MAIL_FROM_NAME="PAIN AUTH LOCAL"

এই মোডে আসল মেইল পাঠায় না; ভেরিফিকেশন কোড ডেভ সার্ভারের টার্মিনালে দেখায়। টেস্টের ধাপ:

1. `wrangler dev --ip 127.0.0.1 --port 8787 --local` চালু রাখুন।
2. ব্রাউজারে http://127.0.0.1:8787/register খুলুন।
3. যেকোনো ইমেইল (যেমন `test@gmail.com`) দিয়ে **GET VERIFICATION CODE** চাপুন।
4. টার্মিনালে দেখবেন:
   `[DEV MAIL] to=test@gmail.com | PAIN AUTH — verification code`
   `Your verification code: 123456`
5. ইউজারনেম, পাসওয়ার্ড আর ওই ৬ সংখ্যার কোড দিয়ে **VERIFY & CREATE ACCOUNT** চাপুন।
6. `/user` পেজে লগইন করে ড্যাশবোর্ড দেখুন।

নোট: একই ইমেইলে ৬০ সেকেন্ড পরপর কোড, দিনে সর্বোচ্চ ৩ বার। `.dev.vars` বদলালে `wrangler dev` রিস্টার্ট করতে হয়। `local-dev` শুধু লোকাল টেস্টের জন্য — `.dev.vars` ডিপ্লয়ে যায় না।

### আসল Gmail-এ কোড পাঠাতে (Brevo)

1. Brevo অ্যাকাউন্টে **SMTP & API → API Keys** থেকে key নিন।
2. **Senders**-এ আপনার Gmail ঠিকানা যোগ করে verify করুন।
3. `.dev.vars`-এ দিন:

       MAIL_API_KEY=xkeysib-...
       MAIL_FROM=your.email@gmail.com
       MAIL_FROM_NAME=PAIN AUTH

4. `wrangler dev` রিস্টার্ট করে `/register` দিয়ে টেস্ট করুন — কোড আসল ইমেইলে যাবে।

## LIVE রিসোর্স (Cloudflare)

| জিনিস | ID / মান |
|---|---|
| Worker script | `pain-auth` → https://painxtools.dpdns.org |
| D1 database | `pain-auth` = `942022cc-1876-41be-a5fa-1125435bfa68` |
| KV namespace | `pain-files` = `5006a69912124afbbe976c20610d5fd4` (`bk:<date>` daily backup, 7-day retention) |
| Cron | `0 3 * * *` (রাত ৩টায় D1 → KV auto backup) |

## Secrets (Cloudflare dashboard-এ সেট করা)

`ADMIN_PASSWORD` · `DISCORD_BOT_TOKEN` · `DISCORD_CLIENT_SECRET` ·
`GROQ_API_KEY` · `GROQ_KEY` · `LOG_WEBHOOK` · `MAIL_API_KEY` ·
`MAIL_FROM` · `MAIL_FROM_NAME` · `NOTIFY_KEY`

`wrangler deploy` করলে dashboard-এর secrets নিজেই বেঁচে থাকে।

## Redeploy

1. `wrangler login` (একবার)
2. `painxtools-site/` ফোল্ডারে: `wrangler deploy`
3. চেক: https://painxtools.dpdns.org

## D1 স্কিমা সিঙ্ক (local ↔ live)

`worker.js` আর লাইভ D1-এর কলাম না মিললে রুট ৫০০ খেতে পারে (আগে `keys.created` vs `created_at` থেকেই হয়েছে)। ডিপ্লয়ের আগে/পরে মিলিয়ে নিন:

    cd painxtools-site
    node schema-sync.js                 # শুধু তুলনা (কিছু বদলায় না)
    node schema-sync.js --dry-run       # লাইভে কোন SQL চালানো হবে দেখায়
    node schema-sync.js --apply         # নিরাপদ যোগ (টেবিল/কলাম/ইনডেক্স) লাইভে
    node schema-sync.js --apply-local   # একই যোগ লোকালে

- শুধু যোগ করে (CREATE TABLE / ADD COLUMN / CREATE INDEX); কিছু delete/rename করে না।
- `created` vs `created_at`-এর মতো সন্দেহজনক rename আর NOT NULL/DEFAULT-এর পার্থক্য নিজে থেকে বদলায় না — ম্যানুয়ালি ঠিক করতে হয়, স্ক্রিপ্ট সেগুলো দেখায়।

## স্মোক টেস্ট

    node smoke.js          # লাইভ + লোকাল
    node smoke.js --live   # শুধু লাইভ
    node smoke.js --local  # শুধু লোকাল

### রোজ চালানো (automatic)

**GitHub Actions:** রিপো GitHub-এ push করলে `.github/workflows/smoke.yml` রোজ ০৪:০০ UTC (বাংলাদেশ সময় সকাল ১০টা)-এ `node smoke.js --live` চালায়, আর Actions ট্যাব → Live smoke test → Run workflow দিয়ে হাতেও চালানো যায়। ফেইল করলে job লাল হয় আর job summary-তে FAILED CHECKS তালিকা দেখা যায়।

**Windows Task Scheduler:**

    powershell -NoProfile -ExecutionPolicy Bypass -File scripts\install-smoke-task.ps1

এটি `PainAuthSmokeTest` নামে রোজ সকাল ১০টার একটি টাস্ক বসায় (সময় বদলাতে `-Time "09:30"`)। আউটপুট যায় `logs\smoke-last.txt` আর `logs\smoke-YYYY-MM-DD.log`-এ। এখনই চালাতে: `schtasks /run /tn PainAuthSmokeTest`। মুছতে: `schtasks /delete /tn PainAuthSmokeTest /f`।
