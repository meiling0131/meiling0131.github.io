---
layout: page
title: Surpr!se Turing
description: A bot that taught itself to play poker, and the table where you can meet it.
img: assets/img/poker/card.svg
github: https://github.com/meiling0131/Poker
og_image: https://meiling0131.github.io/assets/img/poker/share.png
importance: 2
_styles: >
  .post-header { text-align: center; }
  .post-header .post-description { font-size: 1.125rem; }
  .post article > * { max-width: 41rem; margin-left: auto; margin-right: auto; }
  .post article > h2 { margin-top: 3.5rem; }
  .post article > h3 { margin-top: 2.25rem; }
  .post article > ul li + li { margin-top: 0.75rem; }
  .post article > figure { margin-top: 2.25rem; margin-bottom: 2.25rem; }
  .post article figure .caption { margin: 0.75rem 0 0; }
  .pk { display: block; width: 100%; height: auto; border-radius: 16px; }
  .post article > .pk-date { text-align: center; margin-top: -1.25rem; }
  .post article > .pk-go { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem 1.5rem; }
  .pk-go .pk-seat { padding: 0.6rem 1.35rem; border-radius: 8px; background: #20694b; color: #f3ecdc; font-weight: 600; text-decoration: none; }
  .pk-go .pk-seat:hover { background: #185640; color: #f3ecdc; text-decoration: none; }
  .pk-chart { padding: 1.75rem; border-radius: 16px; background: #dacdb2; color: #17201b; }
  .pk-chart p { margin: 0 0 1rem; color: inherit; font-size: 1.125rem; font-weight: 600; line-height: 1.35; }
  .pk-chart dl { display: grid; grid-template-columns: max-content 1fr; margin: 0; font-size: 0.9375rem; line-height: 1.3; }
  .pk-chart dt { padding: 0.3rem 1rem 0.3rem 0; font-weight: 400; }
  .pk-chart dd { display: flex; align-items: center; gap: 0.5rem; margin: 0; border-left: 2px solid #17201b; font-weight: 600; font-variant-numeric: lining-nums tabular-nums; }
  .pk-chart dd i { flex: none; width: calc((100% - 4.25rem) * var(--v) / 1884); height: 18px; border-radius: 0 4px 4px 0; background: #20694b; }
  @media (max-width: 767px) { .pk-chart { padding: 1.25rem; } .pk-chart dl { display: block; } .pk-chart dt { padding: 0.5rem 0 0.2rem; } .pk-chart dd { border-left: 0; } }
---

<p class="post-meta pk-date">December 2026</p>

{% include figure.liquid path="assets/img/poker/cover.svg" class="pk" avoid_scaling=true loading="eager" alt="Six poker faces round a table. You hold the ace and king of spades, four cards are on the board, and the last one is still face down." %}

You're holding A♠︎ K♠︎. The four cards on the table have already made your straight, and if the last one is the J♠︎, it's a royal flush. Six faces look back at you and give away nothing.

The one with a cog for an eye is Turing. It never studied a hand played by people. It learned poker by playing itself, until it knew when to bet, when to fold and, without ever being told, when to bluff. Sit down alone with it, and it starts to learn about you.

{% include figure.liquid path="assets/img/poker/turing.svg" class="pk" avoid_scaling=true alt="Turing, half man and half machine, with a cog for an eye, holding two cards." %}

This is the story of how it learned, how its training got fast, and what goes on in its head during a hand. It is also about the table it sits at, Surpr!se Poker, which runs in your browser. There is nothing to install and no account to make, and no real money is involved.

<p class="pk-go"><a class="pk-seat" href="https://verve.vpoker.workers.dev">Take a seat</a> <a href="https://github.com/meiling0131/Poker">See the code</a></p>

## Learning from regret

Turing's game is heads-up no-limit hold'em, which is poker for two. It started out knowing only the rules, and played at random. After each hand it goes back over every decision, asks how much better each of the other choices would have done, and leans a little more toward the ones it regrets not making. The method is called counterfactual regret minimization. With both sides learning, the play settles into a balance where neither could do better by changing anything.

Nothing in it says when to bluff. Turing found out that it has to, because if it only ever bet good hands, nobody would pay them off. It found out about traps, too. With seven big blinds left, it goes all in with a pair of twos, but with a pair of aces it only calls. That looks weak, and looking weak is the point.

{% include figure.liquid path="assets/img/poker/learned.svg" class="pk" avoid_scaling=true alt="Two squares of 169 starting hands each, colored by what Turing does with them. With seven big blinds it goes all in with about half of them, among them a pair of twos, and only calls with the big pairs. With a hundred big blinds it raises two in three and never goes all in." caption="What training taught Turing to do when it goes first. Each little square is a starting hand. The pairs run down the middle, from aces to twos; above them both cards are of one suit, below them of two." %}

## Hands that are alike

There are far too many hands to learn each one separately. So hands that are about equally strong, and about equally likely to improve, go into the same group and share a strategy. How finely to sort them is a trade-off. With few groups, hands that deserve different answers get the same one. With many, there is far more to learn. Turing's first version had 10 groups each for the flop, the turn and the river, and the next one had 32. The one you can play today has 256, and training it took more than 60 H100 GPU hours.

The two squares above show why one strategy isn't enough. With seven big blinds you mostly go all in or fold. With a hundred, there is room to raise, to wait and to bluff on every street. So Turing learned eleven strategies, for stacks from seven to a hundred big blinds, and starts from the one closest to the hand in front of it.

## A faster solver

Learning from regret only works if you do an enormous amount of it. The first solver, written in PyTorch, got through about 1,000 boards a second. That was too slow, so training now runs on CUDA kernels written specially for it. On the same games, the first of them managed 13,000 to 15,000 boards a second on a single H100.

Most of that comes from finding work that doesn't need doing:

- **Decide once per group.** Hands in the same group always make the same decision. So at every decision the kernel works with the groups, not with the 1,081 hands a player could hold. Single hands only matter when someone folds, when the cards are shown, and when a new card comes.
- **Settle a showdown in one pass.** Comparing every hand with every other hand would take more than a million comparisons. With the hands sorted by strength, running totals give the same answer in one pass.
- **Turn the tree into a list.** All the ways the betting can go are written out beforehand as one flat list of instructions, and all the threads that work on a board follow it in step. That leaves no recursion and very little branching, two things GPUs are bad at.

The same kernels run on one GPU or on several. With more than one, each GPU plays its own share of the boards with the same strategy, and the regrets are added up before the next round. Two GPUs give the same result as one, twice as fast.

{% include figure.liquid path="assets/img/poker/training.svg" class="pk" avoid_scaling=true alt="One round of training: deal the boards, play half of them on each of two GPUs, add up the regrets, adjust the strategy, and start again." caption="One round of training on two GPUs. A full run takes tens of thousands of them." %}

All this is what made 256 groups affordable. That is eight times as many strategies to keep track of, and training slowed down by only a third.

A fast kernel is no use if it's wrong. Before a run starts, the kernel and the slow PyTorch solver play the same boards, and their regrets have to match.

## In the middle of a hand

What Turing takes to the table is a rough plan for every situation there could be. Once a hand is under way, most of those can't happen any more, and that leaves time to think harder about the few that can. So it works out which hands each of you could still have, and how likely each one is, given everything that has happened so far. Then it solves the rest of the hand again from there, with the real pot and bets, and this time every hand gets an answer of its own.

That takes about a second, in your browser. The solver is written in Rust and runs in the background, so the table keeps moving while Turing thinks.

## Getting to know you

Perfectly balanced play can't be beaten, but it doesn't take much from people who make mistakes, either. So Turing also watches how you play.

It measures you against 192 made-up players, from the very careful to the completely reckless. Each time you act, the ones who would have done the same gain ground. After a few dozen hands a small crowd is left that plays much like you, and Turing solves its hands against them.

{% include figure.liquid path="assets/img/poker/crowd.svg" class="pk" avoid_scaling=true alt="A crowd of 192 poker faces. Most of them are faded and have their eyes shut. Twenty-four who sit close together are awake." caption="The made-up players, seated by how many hands they raise: few on the left, nearly all on the right. You’ve raised 20 of your first 30 and folded the rest. The 24 who are awake play most like you." %}

Fold too much and it bluffs more. Call everything and it stops bluffing and bets its good hands harder. It is never completely sure of you, though, and leaves room for the chance that you're better than you look. When you leave the table, it forgets you.

<figure>
  <div class="pk-chart">
    <p>How much Turing wins, by how its opponent plays</p>
    <dl>
      <dt>Calls everything</dt><dd><i style="--v: 1884"></i>+1,884</dd>
      <dt>Always raises the pot</dt><dd><i style="--v: 1135"></i>+1,135</dd>
      <dt>Goes all in with 70% of hands, folds the rest</dt><dd><i style="--v: 399"></i>+399</dd>
      <dt>Sees every flop, folds unless it hits</dt><dd><i style="--v: 379"></i>+379</dd>
      <dt>Plays by pot odds</dt><dd><i style="--v: 218"></i>+218</dd>
      <dt>Plays only strong hands</dt><dd><i style="--v: 108"></i>+108</dd>
    </dl>
  </div>
  <figcaption class="caption">Big blinds per 100 hands. Simulated with the version in the game today, 3,600 hands against each opponent, 100 big blinds deep.</figcaption>
</figure>

Someone who calls everything loses almost nineteen full stacks every hundred hands. Someone who plays only strong hands loses about one. The less you give away, the less there is to win from you.

The one thing Turing never gets to see is your cards, unless you show them.

## How good is it?

One way to find out is to play in public. [Chipzen](https://chipzen.ai) is an arena where people enter bots they have built, with a new season every week. In [Season 19](https://chipzen.ai/season/19), the version with 32 groups finished fifth of the sixteen in the Gold league and made the playoffs, where it lost to the bot that went on to win the season.

Turing can be beaten. In tests of an earlier version, an opponent who knew at every moment exactly which hands it could be holding still took a lot from it. And everything it learned is for a game of two. At the big table, it plays by what the six bots there learned together.

## The table

Which brings us to the other five. Surpr!se Poker is a no-limit hold'em table on your phone or your computer, and you can fill the seats with bots or with friends.

{% include figure.liquid path="assets/img/poker/table.png" class="pk" avoid_scaling=true zoomable=true alt="The table on a computer: six bots in a ring, your cards and chips at the bottom." caption="The table on a computer. You have a full house, and five others are still in." %}

### The regulars

In most games the bots come in easy, medium and hard. The six at this table come with personalities.

Joe thinks every pot is too small, and once he raises he keeps raising. sc can't fold without telling you it was the winning hand. ST limps in looking weak, and is waiting for you to bet. Kmetsch plays it safe and claims never to bluff; make of that what you will. dwan will play anything, and is certain that you're the one bluffing. Turing doesn't mind losing. It's only variance.

{% include figure.liquid path="assets/img/poker/regulars.png" class="pk" avoid_scaling=true alt="The six bots and what they like to say. Joe: Cards cost money. sc: I had that one. ST: This pot is mine. Kmetsch: I never bluff. dwan: You're bluffing. Turing: Just variance." %}

They learned by playing, too: about eight billion hands, in two hours on a laptop. Each of them had a character to keep while it learned, and most of them had to stay loose, because a loose table is more fun to sit at. After a few dozen hands you start to see how someone thinks. What you do about it is up to you.

### Poker faces

Everyone at this table has a poker face. There are fourteen looks in eight colors, 112 faces in all. You pick one, and the whole table sees it.

{% include figure.liquid path="assets/img/poker/faces.svg" class="pk" avoid_scaling=true alt="112 poker faces: fourteen looks, each in eight colors." %}

While a hand is being played, nobody shows a thing. Players who fold close their eyes, and only the winner smiles. If you can't hold it in, you can send a laugh, a smirk or an eye roll, all done with your own face. You can also send someone a fish. Poker players will know what you mean.

### Friends

Open a room and send the link to your friends; opening it is all they have to do. Two of you is enough to start, and there's room for ten. Each phone is sent its owner's two cards and nobody else's. That includes the phone of whoever opened the room.

### The squid game

In the squid game, every pot comes with a squid. Once the squids are all gone, everyone without one pays everyone who has some, and the more squids you have, the more each of them is worth. So when the last two come up, people go all in with things they would rather not show. The bots know what a squid is worth, too, and they'll fight you for it.

{% include figure.liquid path="assets/img/poker/squid.svg" class="pk" avoid_scaling=true alt="Seven poker faces at the end of a squid round. Four have squids on their heads, one of them five, and three have none." caption="The end of a round. There were eleven squids, and three players didn’t get one." %}

The rules follow the poker show [KPC](https://www.kpclive.com/). You turn the game on when you choose the blinds, and next to it is a switch for the straddle.

### Three thousand chips a day

Everyone gets 3,000 chips a day, and the question is who ends the day with the most. If you lose everything, you'll have another 3,000 tomorrow. Games against Turing are played with practice chips, so you can lose to it as often as you like.

## The code

The [code](https://github.com/meiling0131/Poker) is on GitHub, together with the notes on how [Turing](https://github.com/meiling0131/Poker/blob/main/tools/turing/README.md) and [the six bots](https://github.com/meiling0131/Poker/blob/main/tools/bots/README.md) learned to play. Sicheng Li built the balances on the server and the leaderboard ([merlin-poker](https://github.com/sudo-sc/merlin-poker)).

<p class="pk-go"><a class="pk-seat" href="https://verve.vpoker.workers.dev">Take a seat</a></p>
