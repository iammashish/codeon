# CODEON AI — STRICT SURGICAL ENGINEERING RULES

1. **Zero Unrequested Changes:** Sirf wahi function/lines modify karo jo user ne explicitly maangi hain. Baaki poori file untouched rehni chahiye.
2. **Protected Core (DO NOT TOUCH):**
   - `app.js` ka `FIREBASE_CONFIG`, Google Auth, aur LocalStorage chat history structure kabhi reset ya overwrite nahi hoga.
   - Existing working Gemini model list aur quota logic nahi badlega.
3. **Preview-First Deployment:**
   - Koi bhi naya feature direct `main` branch par push nahi hoga.
   - Pehle `dev` branch par push karke Vercel Preview URL par test hoga.
4. **Backup & Syntax Gate:**
   - Har edit se pehle `.bak` backup banega aur `node --check` pass hona zaroori hai.
