# પરમસખી માટે Birthday Surprise ✿

આ MERN starter project માં React + Vite frontend, Express + MongoDB backend, તમારા 5 ફોટા અને આપેલું રાજસ્થાની ગીત સામેલ છે. અપલોડ કરેલો MP4 વિડિયો ઇરાદાપૂર્વક સામેલ કર્યો નથી.

## વેબસાઇટમાં શું છે?
1. Welcome — birthday landing page અને surprise entry
2. Memories — 5 Polaroid ફોટા, click કરતાં મોટો ફોટો
3. A Letter — ખોલી શકાય એવું animated envelope અને birthday letter
4. Make a Wish — interactive cake, candle blow અને confetti
5. Finale — final birthday message અને ફરીથી શરૂઆત

Music player માં `Play our song` દબાવવાથી આપેલું MP3 વાગશે. Mobile browser માં અવાજ આપમેળે શરૂ થતો નથી, તેથી આ બટન જરૂરી છે.

## આ project માં પહેલેથી થયેલું personalization
- મિત્રનું નામ: Jeni
- પ્રેમાળ સંબોધન: પરમસખી
- Birthday: 27 November 2006
- Letter sign-off: Your Best Friend

વધુ વ્યક્તિગત શબ્દો ઉમેરવા માટે `client/src/App.jsx` માં letter copy edit કરી શકો.

## Laptop વગર deploy કરવાની સરળ રીત

તમારા Android ફોનના Chrome માં આ પ્રોજેક્ટ GitHub પર upload કરી શકાય છે. ફોનમાં Chrome → ત્રણ ડોટ → Desktop site ચાલુ કરશો તો કામ સરળ થશે.

### A. GitHub પર project મૂકો
1. https://github.com/new ખોલો અને `paramsakhi-birthday-surprise` નામે Public અથવા Private repository બનાવો.
2. ZIP extract કરીને project ના બધા folders/files repository માં upload કરો. GitHub web upload માં folder drag/drop શક્ય ન હોય તો GitHub mobile app અથવા Replit import વિકલ્પ વાપરો.

### B. Frontend — Vercel
1. https://vercel.com પર GitHub વડે sign in કરો.
2. Add New → Project → આ repository પસંદ કરો.
3. Root Directory `client` રાખો.
4. Framework `Vite`, Build Command `npm run build`, Output Directory `dist`.
5. Deploy દબાવો. તમને public `https://....vercel.app` link મળશે.

### C. Backend — Render
1. https://render.com પર GitHub વડે sign in કરો.
2. New → Web Service → repository પસંદ કરો.
3. Root Directory `server`, Build Command `npm install`, Start Command `npm start`.
4. Environment Variables માં `MONGODB_URI` અને `CLIENT_URL` ઉમેરો. `CLIENT_URL` માં Vercel website URL મૂકો.
5. Deploy પછી Render backend URL મળશે.

### D. MongoDB Atlas
1. https://www.mongodb.com/atlas/database પર free cluster બનાવો.
2. Database user બનાવો અને Network Access માં Render માટે જરૂરી access સેટ કરો.
3. Connect → Drivers માંથી connection string copy કરો.
4. Render ના `MONGODB_URI` માં મૂકો. Password માં special characters હોય તો URL encode કરજો.

### E. Frontend ને backend સાથે જોડવું
Vercel project → Settings → Environment Variables માં `VITE_API_URL` નામે Render backend URL ઉમેરો (જેમ કે `https://your-api.onrender.com`) અને redeploy કરો. Make a Wish page પર લખેલી wish હવે MongoDB માં save થઈ શકે છે. Backend health test:
`https://YOUR-RENDER-SERVICE.onrender.com/api/health`

## માત્ર ફોનથી સૌથી સરળ વિકલ્પ
જો GitHub માં folders upload કરવું મુશ્કેલ લાગે તો https://replit.com ખોલો, ZIP upload/import કરો, project માં shell ઉપલબ્ધ હોય તો root માં `npm run install:all` અને `npm run dev` ચલાવો. Public deployment માટે Replit ની હાલની plan/availability તપાસો. Vercel + Render + Atlas વધુ અલગ અને નિયંત્રિત deployment આપે છે.

## ધ્યાનમાં રાખવું
- Song file તમે આપેલી છે. જાહેર વેબસાઇટ પર ગીત વાપરતાં પહેલાં તેની public sharing/copyright પરવાનગી હોવાની ખાતરી કરો.
- MongoDB વગર પણ frontend ના બધા pages, gallery, music, letter અને cake interaction ચાલશે.
- Public link મિત્રને birthday ના દિવસે મોકલશો. Surprise બગડે નહીં તે માટે પહેલાં પોતે mobile માં test કરો.


## આ આવૃત્તિમાં Jeni માટે personalization
- Birthday girl: **Jeni**
- Nickname: **પરમસખી**
- Birthday: **27 November 2006**
- Sign-off: **Your Best Friend Aryan**
- Uploaded MP4 વિડિયો સામેલ નથી; પાંચ ફોટા અને આપેલું MP3 ગીત સામેલ છે.
