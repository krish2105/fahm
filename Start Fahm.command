#!/bin/zsh
# Double-click to start Fahm. Close this window to stop it.
cd "$(dirname "$0")/fahm-app" || exit 1
command -v npm >/dev/null || { echo "Please install Node.js from https://nodejs.org first."; read -r; exit 1; }
[ -d node_modules ] || npm install
npm run build || { echo "The build failed. Use the offline HTML file instead."; read -r; exit 1; }
(sleep 3 && open http://localhost:3210) &
npm start
