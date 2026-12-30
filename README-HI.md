# FF Battle Arena — Starter Website

यह ZIP मोबाइल और कंप्यूटर दोनों पर खुलने वाला responsive frontend starter है।

## इसमें क्या है?
- Dark + neon green gaming homepage
- Tournament cards और Solo / Duo / Squad filters
- Player login का demo dialog
- How to play और sample leaderboard
- मोबाइल के लिए responsive layout

## मोबाइल से GitHub पर कैसे डालें?
1. GitHub में `ff-battle-arena` नाम की repository बनाएँ।
2. ZIP को extract करें।
3. Repository में **Add file → Upload files** चुनें।
4. `index.html`, `styles.css`, `app.js` और यह README अपलोड करें।
5. Commit changes करें।
6. Repository Settings → Pages → Deploy from a branch → `main` → `/ (root)` चुनें।
7. Save करें। GitHub Pages URL कुछ मिनट में उपलब्ध होगा।

## जरूरी: अभी क्या demo है?
Tournament cards, entry fee, prize pool, slots, leaderboard और login अभी sample/demo UI हैं। असली account login, secure admin roles, tournament database, room credentials, wallet ledger, payment verification और payouts अभी जुड़े नहीं हैं। इस ZIP में कोई असली payment collection या cash wallet नहीं है।

## अगला development चरण
Firebase Authentication + Firestore + Security Rules जोड़ें। Admin role को केवल सुरक्षित server-side custom claims से दें। Client-side JavaScript में admin password या payment secret कभी न रखें। Payment integration केवल लागू कानूनों और provider approval की जाँच के बाद करें।

## Free Fire note
FF Battle Arena एक स्वतंत्र community project है; यह Garena या Free Fire से संबद्ध नहीं है।