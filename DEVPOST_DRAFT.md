# Devpost draft — Common Ground

## Inspiration
A community can share a challenge without everyone having to arrive at the same answer.

## Project description
Common Ground is a village-building daily logic puzzle where players place houses, gardens and wells under simple adjacency rules. Each included puzzle has multiple valid layouts, giving players a reason to compare their approaches without spoiling the solution.

## How to play
Choose a tile and place it on an open cell. Every house must neighbor a garden, every garden must neighbor a well, and houses cannot neighbor each other. Only edge-sharing cells count as neighbors. Place all the tiles while respecting blocked spaces.

## How it was built
The current local prototype uses browser JavaScript and a shared puzzle engine with an exhaustive solution checker. Reddit integration remains to be completed.

## Challenges
Designing small puzzles that are solvable in more than one way and communicating rules clearly without revealing answers.

## Accomplishments
The four initial puzzle layouts have been checked by an exhaustive solver and each has multiple valid arrangements.

## What's next
Complete Devvit Web integration, server-side validation, persistent progress and real Reddit playtesting.
