# tranuong-deploy

Chay local va deploy Railway cho landing page React (CDN + Babel in-browser).

## Yeu cau

- Node.js 18+ (khuyen nghi Node.js 20 LTS)
- npm

## Cai dat

```bash
npm install
```

## Chay local

```bash
npm run dev
```

Mac dinh app se chay tai:

- http://localhost:3100

## Deploy Railway

Project da duoc chuan bi san voi:

- `server.js`: static server Node.js doc cong `PORT` tu Railway
- `railway.json`: cau hinh build/deploy mac dinh cho Railway
- `npm start`: lenh start production tren Railway

### Quy trinh

1. Push source len GitHub.
2. Tao project moi tren Railway va connect repo.
3. Railway se auto build (Nixpacks) va chay `npm start`.
4. Sau khi deploy xong, mo domain do Railway cap de kiem tra.

## Ghi chu

- Du an nay dang dung React/ReactDOM/Babel qua CDN trong `index.html`.
- Khong can build step; chi can static server de browser load cac file `.jsx` dung cach.
