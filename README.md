# The Marble Game

Our family's Marble Game, played online with cards. One page, one shared table: everyone who opens the link is in the same game. No accounts.

- `index.html` is the whole game. GitHub Pages serves this branch (`online`). Bump `BUILD` when it changes; it shows at the bottom of the page.
- The table is one Firestore document, `marblegame/family-table`, in the same Firebase project as Brambleroot. Moves save in a transaction, so two people acting at once can't overwrite each other.
- `marble-rule.txt` is the Firestore rule the game needs. Without it nobody can load the table.
- A seat belongs to the browser that took it. If someone switches phones mid-game, they tap their name to take the seat back. "Empty all seats" clears the table between games.
- Anyone with the link can play, and hands are readable by someone who digs into the data. It's a family game.

The 2020 version is on `master`.
