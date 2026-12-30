# FF Battle Arena — Premium Red Edition

यह responsive वेबसाइट starter मोबाइल और कंप्यूटर दोनों के लिए बनाया गया है। Design: premium black + red esports look.

## Files
- `index.html` — homepage structure
- `styles.css` — responsive design
- `app.js` — tournament filters, demo buttons, mobile menu and login preview
- `admin/` — Firebase-based admin starter files

## GitHub पर मौजूदा वेबसाइट अपडेट करें (मोबाइल से)
1. ZIP डाउनलोड करके Files app में खोलें और Extract करें।
2. GitHub में अपनी `ff-battle-arena` repository खोलें।
3. पुराने root `index.html`, `styles.css`, `app.js` को नए files से replace करें। अगर GitHub mobile पर folder upload सुविधा न दिखाए, तो एक-एक file खोलकर Edit (pencil) से पूरा content replace करें और Commit changes करें।
4. `admin/` folder की मौजूदा Firebase files को बिना जरूरत overwrite न करें। इस ZIP में दिए `admin/` files तभी upload करें जब आप पुराने admin folder को replace करना चाहते हों।
5. GitHub repository → Settings → Pages में `Deploy from a branch`, branch `main`, folder `/ (root)` चुनकर Save करें। कुछ मिनट बाद Pages URL refresh करें।

## Demo और असली फीचर का फर्क
Tournament entries, fees, prize amounts, slots, leaderboard और login इस version में demo placeholders हैं। कोई असली registration, payment, wallet, prize payout या room credentials जारी नहीं होते। Admin panel भी Firebase configuration और सुरक्षित admin claim के बाद ही काम करेगा।

## Firebase/Admin सुरक्षा
- Firebase web config public site में हो सकती है, लेकिन service-account private key कभी GitHub पर upload न करें।
- Admin custom claim केवल trusted server/Admin SDK से सेट करें।
- Firestore Security Rules deploy और test करें।
- Payment gateway, wallet या cash prize चालू करने से पहले लागू भारतीय कानून, tax और payment provider/game publisher terms की जाँच करें।

यह स्वतंत्र community project है, Garena या Free Fire से संबद्ध नहीं है। Official logos/characters/assets का उपयोग अनुमति के बिना न करें।
