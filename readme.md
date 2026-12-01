# StudySpace: publish karne ki guide

## Is folder mein kya hai
| File | Kis kaam ki |
|---|---|
| `index.html` | Poori app. **Naam yahi rehna chahiye**, taake address kholte hi app khule. |
| `manifest.webmanifest` | Phone par "Install app" / Home screen par add karne ke liye. |
| `sw.js` | Offline chalne aur install hone ke liye (service worker). |
| `icons/` | App ke icons (192, 512, maskable, iPhone, favicon). |
| `favicon.ico` | Browser tab ka chhota icon. |
| `_headers` | Netlify ki settings: update foran dikhane ke liye cache rules. |
| `404.html` | Galat address par app ko khol deta hai. |
| `robots.txt` | Search engines ke liye. |
| `privacy.html` | Privacy policy. **Apni email likh do** (`[your email here]`). Play Store par chahiye hoti hai. |
| `extras/assetlinks.json` | Sirf tab jab link ko converted Android app mein kholna ho (neeche dekho). Deploy mat karo jab tak bhar na lo. |

## Netlify par daalna
1. app.netlify.com/drop kholo.
2. Is **poore folder** ko (zip nahi, andar ki files wala folder) page par drag karo. `index.html` folder ke andar hi honi chahiye.
3. Site ka naam badal lo: Site settings, Change site name (jaise `mystudyspace`). Address ban jayega `https://mystudyspace.netlify.app/`.
4. Naya version daalna ho to: `index.html` badlo, `sw.js` mein `VERSION = "studyspace-v2"` kar do (har dafa number barhao), aur folder dobara drag karo.

## Check karo
- Address kholo, phir phone par browser menu mein **Install app** / **Add to Home screen** aana chahiye.
- Ek dafa kholne ke baad internet band karke dobara kholo: app khulni chahiye (AI aur PDF banana internet mangte hain).
- Share dialog mein apna address likho, phir WhatsApp link bhej kar dost ke phone par test karo.

## HTML ko app banane wale converter ke liye
- Converter mein **file nahi, apna Netlify address** do. Tab manifest, icons aur offline sab saath chalte hain.
- Converter ki settings mein **downloads allow** aur **external links (WhatsApp) allow** zaroor karo.
- Link tap par app khud khule (deep link), uske liye converter mein "App Links" ya "Deep links" ka option chahiye. Aisa ho to:
  1. Converter app ka **package name** aur **SHA-256 fingerprint** dega.
  2. `extras/assetlinks.json` mein dono bhar do.
  3. Folder mein `.well-known/assetlinks.json` ke taur par rakho aur dobara deploy karo.
  4. Check: `https://tumhara-address/.well-known/assetlinks.json` browser mein khule.
- Play Store par daalna ho to privacy policy ka address `https://tumhara-address/privacy.html` hoga.
