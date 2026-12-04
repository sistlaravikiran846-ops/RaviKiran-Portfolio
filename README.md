# Ravi Kiran Sistla — Portfolio (Mobile-ready)

Responsive personal portfolio inspired by the Shubham Pitekar reference. Includes the World of AI 3D cube with slow automatic rotation and pointer/touch drag.

## Open on your computer
1. Extract this ZIP.
2. Open the `Ravi-Kiran-Portfolio-MobileReady` folder in VS Code.
3. Start Live Server on `index.html`.
4. On the same computer, open `http://localhost:5500/index.html` (or use the URL Live Server displays; its port may differ).

## Open on your phone over Wi-Fi
Your phone and computer must be connected to the same Wi-Fi network.

1. In VS Code Settings, search **Live Server: Host** and set it to `0.0.0.0`.
   - Or add this to VS Code `settings.json`: `"liveServer.settings.host": "0.0.0.0"`
2. Stop and restart Live Server.
3. On Windows, open Command Prompt and run `ipconfig`. Find the computer's **IPv4 Address** under the active Wi-Fi adapter (often like `192.168.1.25`).
4. On your phone, open a browser and enter `http://YOUR-COMPUTER-IP:5500/index.html`, replacing `YOUR-COMPUTER-IP` with that IPv4 address. Example format: `http://192.168.1.25:5500/index.html`.
5. If prompted, allow Live Server through the computer's firewall on your private network.

Do not use `0.0.0.0` as the browser URL. It is the server bind address; use `localhost` on the computer and the computer's actual Wi-Fi IPv4 address on your phone. If Live Server uses another port, replace `5500` with that port.

## Files
- `index.html` — website content
- `style.css` — styling and responsive mobile layout
- `script.js` — cube motion and mobile navigation

Some project cards are temporary concepts and marked as in progress. Replace them with real projects as they develop.
