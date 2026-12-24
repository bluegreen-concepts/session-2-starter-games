# Starter games for the session 2 lab

Three small games that already work, for *Creating Digital Experiences with AI* (PSYCH 350VC). Use one as your starting point if building your own takes too long. Starting here is a normal way to work: most projects begin from something that already exists.

| Game | Folder | How to play |
| --- | --- | --- |
| Tic-tac-toe | `tic-tac-toe` | Two players take turns on one computer |
| Snake | `snake` | Arrow keys, or the buttons under the board |
| Memory match | `memory-match` | Turn over two cards at a time and find the pairs |

They're plain on purpose. None of them keeps score or has a reset button, so there's plenty for you to add.

## Get a copy

**If you and your partner already have a repo**, open its folder in the **Code** tab of the Claude Desktop app and paste this. Change `snake` to the game you want.

```text
Copy the files in the snake folder of https://github.com/bluegreen-concepts/session-2-starter-games into the main folder of my project.
If files with the same names are already there, tell me before you replace them.
Then open the game in my browser. When I say it works, commit it to main and push it to GitHub.
```

**If you don't have a repo yet**, one partner makes one from this page:

1. Click **Use this template**, then **Create a new repository**.
2. Give it a name and choose **Public**.
3. Click **Create repository from template**.
4. Add your partner as a collaborator, the same way as in the lab guide.

Use the template rather than the **Fork** button. In a fork, a new pull request is aimed at the original repo (this one), not at yours.

## What's in each game

| File | What it does |
| --- | --- |
| `index.html` | What's on the page: the title, the instructions, the board |
| `style.css` | How it looks: colours, fonts, sizes |
| `game.js` | How it behaves: turns, rules, winning and losing |

To play, open the game's `index.html` in your browser. Nothing to install.
