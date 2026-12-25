JADIBOTDAN — 1 Folder Siap Deploy Vercel
========================================
Isi folder:
- index.html        (Frontend lengkap 12 cincin rotary wheel + PSP controller + background backgoo.jpg)
- api/pair.js       (Proxy Vercel -> http://node.jkt48node.id:3534/api/pair)
- api/status.js     (Proxy Vercel -> http://node.jkt48node.id:3534/api/status)
- api/stop.js       (Proxy Vercel -> http://node.jkt48node.id:3534/api/stop)
- vercel.json       (Config routing Vercel)

Cara pakai:
1. Extract ZIP ini.
2. Masukkan file gambar background kamu (backgoo.jpg) ke folder utama sejajar dengan index.html.
3. Upload/push ke GitHub lalu deploy ke Vercel.
4. Di Vercel -> Settings -> Environment Variables, tambahkan:
   BOT_API_URL = http://node.jkt48node.id:3534
