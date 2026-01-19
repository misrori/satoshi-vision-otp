
# Blockchain Wallet UI – Secure, Compliant Crypto Transfers

Ez egy **React + Vite alapú front-end alkalmazás**, amely egy ötletversenyre készült az **OTP által meghirdetett kihívásra**.  
A kihívás célja: **gyors, biztonságos és jogszabályoknak megfelelő blokklánc-alapú pénzküldési élmény**.

Ez a projekt **nem egy új blockchain hálózatot valósít meg**, hanem egy **felhasználóbarát, szabályozási követelményekkel kompatibilis UI-t** biztosít existing hálózatokhoz.

---

## 🎯 Projekt célja

A kriptovaluták széleskörű elterjedésének egyik fő gátja a bonyolult használat és a szabályozásoknak való megfelelés bizonytalansága.  
Ez az alkalmazás:
- egy **átlátható kezelőfelületet** ad a kripto tranzakciókhoz,
- segíti a felhasználókat az **adókötelezettségek kezelésében**,
- és beépíti a **magyar és EU-s megfelelőségi kereteket**.

---

## ⭐ Fő funkciók

### 🔐 Adótárca (Tax Wallet) – Kiemelt feature

Az adótárca funkció lehetővé teszi, hogy:
- külön kezelje az adózással érintett tranzakciókat,
- áttekinthetővé tegye az adóalapot,
- és segítséget nyújtson a későbbi riportálásban és könyvelésben.

Ennek célja, hogy a kriptohasználat **ne okozzon jogi vagy adózási kockázatot**.

---

### 🛡️ Tárcacím ellenőrzés & AML megfelelés

A projekt másik kulcsfontosságú eleme a **wallet address validation** (tárcacím-ellenőrzés).  
Ez a funkció a releváns **anti-pénzmosási (AML) és pénzügyi megfelelőségi követelményekhez illeszkedik**, különös tekintettel a 2025-ös magyar szabályozásra.

#### 📌 2025. december 27-től hatályos magyar validációs tanúsítvány-követelmény

Magyarországon **2025. december 27-től** a kripto-eszközök pénzre vagy más kripto-eszközre történő átváltása — akár fiatba, akár cross-crypto módon — **csak akkor jogszerű**, ha a tranzakció **érvényes validációs tanúsítvánnyal (compliance certificate)** rendelkezik, amelyet egy **SZTFH-engedéllyel rendelkező validáló szolgáltató** állított ki. :contentReference[oaicite:0]{index=0}

Ez a tanúsítvány igazolja, hogy a tranzakció:
- megfelel az ügyfél- és tranzakcióazonosítási követelményeknek,  
- és megfelel a magyar jogszabályoknak és pénzmosás elleni előírásoknak. :contentReference[oaicite:1]{index=1}

Ennek hiányában a tranzakció **érvénytelennek minősül jogilag**, és nem tekinthető törvényes kripto-átváltásnak. :contentReference[oaicite:2]{index=2}

#### 🧾 Kriminalizálás és szankciók

A magyar szabályozás — a Kriptotörvény és a Büntető Törvénykönyv módosítása szerint — büntetőjogi következményeket is kapcsol a validálás hiányához:  
- **jogosulatlan kripto-átváltási szolgáltatás nyújtása** és  
- **validálás nélküli tranzakciók használata**  
akár bűncselekménynek is minősülhet. :contentReference[oaicite:3]{index=3}

---

### 📊 Alap wallet funkciók

A UI-ban elérhetők:
- Kripto küldése és fogadása
- Tranzakciós előzmények (history)
- Chartok és statisztikák
- Felhasználóbarát, modern kezelőfelület

---

## 🛠️ Technológiai stack

- **React**
- **Vite**
- **Node.js**
- UI generálva Lovable-lel

> Megjegyzés: Ez jelenleg front-end demo/prototípus; backend és blokklánc-node integráció későbbi fejlesztési fázisban.

---

## 🚀 Telepítés és futtatás

### Szükséges eszközök
- Node.js (18+ javasolt)
- npm

### Telepítés
```bash
npm install
````

### Fejlesztői mód

```bash
npm run dev
```

Ezután az alkalmazás elérhető lesz a lokális böngészőcímen.

---

## 📌 Projekt státusz

✅ Funkcionális UI és koncepció
✅ Adótárca és compliance-ellenőrzés
🧩 Backend és validátor-szolgáltatás integráció tervezés alatt

---

## 📍 Záró gondolatok

Ez a projekt egy **ötletversenyre készült prototípus**, amely azt demonstrálja, hogyan lehet egy **bonyolult jogi és pénzügyi keretrendszerben is használható, felhasználóbarát kripto-walletet** létrehozni — mindezt úgy, hogy megfelel a modern **AML és magyar validációs követelményeknek**.

