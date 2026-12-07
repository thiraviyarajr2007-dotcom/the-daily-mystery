# Common Ground

A daily 3×3 village-building logic puzzle. Place every House, Garden and Well: each House must touch a Garden, each Garden must touch a Well, and Houses cannot touch each other. Touch means sharing an edge, not a corner. Blocked cells cannot be used. Choose a tile and then an empty cell; select an occupied cell to clear it. Undo and Reset are available.

The game uses the device’s UTC date, changes at 00:00 UTC, and cycles four puzzles. Progress is stored in browser localStorage on each device. The current playtest build validates moves and wins in the browser.

## Run locally

With Node installed, run `npm install`, then `npm test` and `npm run build`. To open the game outside Reddit, serve the project root with `python -m http.server 8000` and open http://localhost:8000/src/client/.

## Reddit playtest

This project is configured for the registered Devvit app `the-daily-mystery`. Run `npm run login` if the CLI needs authentication, then authorize Devvit in the browser using a Reddit account with access to the app. Run `npm run dev` from this directory and open the playtest URL Devvit prints. Select **Play today’s puzzle** in the Common Ground post. A subreddit moderator can also create a post from the **Create a Common Ground post** menu action.

Puzzle solution counts, including reflected or rotated layouts: Meadow 64, Stone 8, Corner 37, Lanes 6. The four layouts repeat in order; this is not unlimited unique content. Emoji are rendered by the user's platform.
