# Bhootiya Group

Somebody in the family group is not themselves tonight. Find the ghost by the way it types.

**Play it: https://shineyrbl-byte.github.io/bhootiya-group/**

![Bhootiya Group](screenshot.png)

## How to play

Six family members, each with their own way of typing. Every hour the ghost pretends to be one of them and makes one small mistake. Read the chat, find it and remove that person. Three wrong guesses, or an empty battery, and the night is over. Eight hours until morning.

## How it works

The story is one data file: people, habits, facts and eight nights. The tests check the habits by program: on the nights when the ghost breaks a habit, only the ghost breaks it. The family is invented.

Plain HTML, CSS and JavaScript. No build step and no accounts. The rules are in `logic.js` and the screen is in `app.js`.

## Run it

```
npm run dev
npm test
```

Then open http://localhost:4190.
