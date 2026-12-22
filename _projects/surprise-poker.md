---
layout: page
title: Surpr!se Poker
description: A poker table in your browser, and a bot that taught itself to play.
img: assets/img/poker/card.svg
github: https://github.com/meiling0131/Poker
og_image: https://meiling0131.github.io/assets/img/poker/share.png
importance: 2
_styles: >
  .post-header { text-align: center; }
  .post-header .post-description { font-size: 1.125rem; }
  .post article > p, .post article > h2, .post article > h3, .post article > ul { max-width: 41rem; margin-left: auto; margin-right: auto; }
  .post article > h2 { margin-top: 3.5rem; }
  .post article > h3 { margin-top: 2.25rem; }
  .post article > ul li + li { margin-top: 0.75rem; }
  .post article figure { margin: 2.25rem 0; }
  .post article figure .caption { max-width: 41rem; margin: 0.75rem auto 0; }
  .pk { display: block; width: 100%; height: auto; border-radius: 16px; }
  .post article > .pk-date { text-align: center; margin-top: -1.25rem; }
  .post article > .pk-go { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem 1.5rem; }
  .pk-go .pk-seat { padding: 0.6rem 1.35rem; border-radius: 8px; background: #20694b; color: #f3ecdc; font-weight: 600; text-decoration: none; }
  .pk-go .pk-seat:hover { background: #185640; color: #f3ecdc; text-decoration: none; }
  .pk-chart { padding: 2rem; border-radius: 16px; background: #dacdb2; color: #17201b; }
  .pk-chart p { margin: 0 0 1rem; color: inherit; font-size: 1.125rem; font-weight: 600; line-height: 1.35; }
  .pk-chart dl { display: grid; grid-template-columns: 46% 1fr; margin: 0; font-size: 0.9375rem; line-height: 1.3; }
  .pk-chart dt { padding: 0.3rem 1rem 0.3rem 0; font-weight: 400; }
  .pk-chart dd { display: flex; align-items: center; gap: 0.5rem; margin: 0; border-left: 2px solid #17201b; font-weight: 600; font-variant-numeric: lining-nums tabular-nums; }
  .pk-chart dd i { flex: none; width: calc((100% - 4.25rem) * var(--v) / 1889); height: 18px; border-radius: 0 4px 4px 0; background: #20694b; }
  @media (max-width: 576px) { .pk-chart { padding: 1.25rem; } .pk-chart dl { display: block; } .pk-chart dt { padding: 0.5rem 0 0.2rem; } .pk-chart dd { border-left: 0; } }
---

<p class="post-meta pk-date">December 2026</p>

{% include figure.liquid path="assets/img/poker/cover.svg" class="pk" avoid_scaling=true loading="eager" alt="Six poker faces round a table. You hold the ace and king of spades, four cards are on the board, and the last one is still face down." %}

You're holding A♠︎ K♠︎. The four cards on the table have already made your straight, and if the last one is the J♠︎, it's a royal flush. Six faces look back at you and give away nothing.

Surpr!se Poker is a no-limit hold'em table in your browser, on a phone or a computer. You can play against six bots who each have their own personality, open a room for your friends, or sit down one on one with Turing, a bot that learned heads-up poker by playing itself. There is nothing to install and no account to make, and no real money is involved.

<p class="pk-go"><a class="pk-seat" href="https://verve.vpoker.workers.dev">Take a seat</a> <a href="https://github.com/meiling0131/Poker">See the code</a></p>

{% include figure.liquid path="assets/img/poker/table.png" class="pk" avoid_scaling=true zoomable=true alt="The table on a computer: six bots in a ring, your cards and chips at the bottom." caption="The table on a computer. You have a full house, and five others are still in." %}

## Poker faces

Everyone at this table has a poker face. There are fourteen looks in eight colors, 112 faces in all. You pick one, and the whole table sees it.

{% include figure.liquid path="assets/img/poker/faces.svg" class="pk" avoid_scaling=true alt="112 poker faces: fourteen looks, each in eight colors." %}

While a hand is being played, nobody shows a thing. Players who fold close their eyes, and only the winner smiles.

If you can't hold it in, you can send it. The laugh, the smirk and the eye roll are all done with your own face. You can also send someone a fish. Poker players will know what you mean.

{% include figure.liquid path="assets/img/poker/reactions.svg" class="pk" avoid_scaling=true alt="Twelve reactions to send: laughing, smirking, thinking, rolling eyes, angry, clown, crying, thumbs up, please, fire, a chip flying away and a fish." %}

## The regulars

In most games the bots come in easy, medium and hard. The six at this table come with personalities.

Joe thinks every pot is too small, and once he raises he keeps raising. sc can't fold without telling you it was the winning hand. ST limps in looking weak, and is waiting for you to bet. Kmetsch plays it safe and claims never to bluff; make of that what you will. dwan will play anything, and is certain that you're the one bluffing. Turing doesn't mind losing. It's only variance.

{% include figure.liquid path="assets/img/poker/regulars.png" class="pk" avoid_scaling=true alt="The six bots and what they like to say. Joe: Cards cost money. sc: I had that one. ST: This pot is mine. Kmetsch: I never bluff. dwan: You're bluffing. Turing: Just variance." %}

Underneath, they share one sound strategy: which hands to play from which seat, how much to bet on which board, how often a bluff has to work. Each personality bends it in its own direction, but only toward plays that are reasonable at the price, so nobody throws chips away just to stay in character. After a few dozen hands you start to see how someone thinks. What you do about it is up to you.

## Turing

{% include figure.liquid path="assets/img/poker/turing.svg" class="pk" avoid_scaling=true alt="Turing, half man and half machine, with a cog for an eye, holding two cards." %}

One on one, Turing is a different opponent. It has its own strategy there, and nobody taught it: it has never seen a hand played by people.

It learned by playing itself. After each hand it goes back over every decision, asks how much better each of the other choices would have done, and leans a little more toward the ones it regrets not making. The method is called counterfactual regret minimization. Nothing in it says when to bluff. Turing found out that it has to, because if it only ever bet good hands, nobody would pay them off.

There are far too many hands to learn each one separately, so hands that are about equally strong, and about equally likely to improve, go into the same group and share a strategy. Turing's first version had 10 groups each for the flop, the turn and the river, and the one you can play today has 32. The newest has 256 and is still being tested. Training it takes more than 60 H100 GPU hours.

How deep the stacks are changes the game, too. With seven big blinds you mostly go all in or fold. With a hundred, there is room to bluff on every street. So Turing learns eleven strategies, one for each depth, and plays the one closest to the hand in front of it.

{% include figure.liquid path="assets/img/poker/stacks.svg" class="pk" avoid_scaling=true alt="Eleven stacks of chips: 7, 10, 12, 15, 20, 25, 35, 45, 60, 80 and 100 high." caption="Turing's eleven stack depths. Each chip is one big blind." %}

### A faster solver

Learning from regret only works if you do an enormous amount of it. The first solver, written in PyTorch for the big table, got through about 1,000 boards a second. That was too slow, so training now runs on CUDA kernels written specially for it, for one GPU or several. On the same games, the first of them managed 13,000 to 15,000 boards a second on a single H100.

Most of that comes from finding work that doesn't need doing:

- **Decide once per group.** Hands in the same group always make the same decision. So at every decision the kernel works with the groups, not with the 1,081 hands a player could hold. Single hands only matter when someone folds, when the cards are shown, and when a new card comes.
- **Settle a showdown in one pass.** Comparing every hand with every other hand would take more than a million comparisons. With the hands sorted by strength, running totals give the same answer in one pass. Two hands that need the same card can't both be out there, and those pairs are taken out exactly.
- **Turn the tree into a list.** All the ways the betting can go are written out beforehand as one flat list of instructions. The 384 threads that work on a board follow it in step, so there is no recursion and very little branching.
- **Keep the GPU busy.** With 32 groups, two boards fit on each of the GPU's processors, so one can compute while the other waits. When this was added, heads-up training got 30 percent faster.

The same kernels run on one GPU or on several. With more than one, each GPU plays its own share of the boards with the same strategy, and the regrets are added up before the next round. Two GPUs give the same result as one, twice as fast.

{% include figure.liquid path="assets/img/poker/training.svg" class="pk" avoid_scaling=true alt="One round of training: deal the boards, play half of them on each of two GPUs, add up the regrets, adjust the strategy, and start again." caption="One round of training on two GPUs. A full run takes tens of thousands of them." %}

All this is what made 256 groups affordable. That is eight times as many strategies to keep track of, and it leaves room for only one board per processor again. But there are still the same 1,081 hands to play, and training slowed down by only a third: from about 3,700 boards a second to 2,500, a hundred big blinds deep on one H100.

A fast kernel is no use if it's wrong. Before a run starts, the kernel and the slow PyTorch solver play the same boards, and their regrets have to match.

### At the table

However many groups there are, hands in the same one still have to share an answer. So from the turn on, Turing stops looking its moves up. It works out which hands each of you could still have, and how likely each one is, given everything that has happened so far. Then it solves the rest of the hand from there, with every hand on its own and the real pot and bets.

This happens in your browser, in about a second. The solver is written in Rust and compiled to WebAssembly, and it runs in the background, so the table keeps moving while Turing thinks.

It also watches how you play: how often you fold to a bet, how often you bet when it checks, what you turn over at the end. A few hands change little, but a habit changes a lot. Fold too much and it bluffs more. Call everything and it stops bluffing and bets its good hands harder. When you leave the table, it forgets you.

<figure>
  <div class="pk-chart">
    <p>How much Turing wins, by how its opponent plays</p>
    <dl>
      <dt>Calls everything</dt><dd><i style="--v: 1889"></i>+1,889</dd>
      <dt>Always raises the pot</dt><dd><i style="--v: 923"></i>+923</dd>
      <dt>Goes all in with 70% of hands, folds the rest</dt><dd><i style="--v: 335"></i>+335</dd>
      <dt>Calls anything before the flop, small bets after it</dt><dd><i style="--v: 212"></i>+212</dd>
      <dt>Makes the smallest raise with half of hands</dt><dd><i style="--v: 126"></i>+126</dd>
      <dt>Goes all in with 35% of hands, folds the rest</dt><dd><i style="--v: 91"></i>+91</dd>
      <dt>Sees every flop, then folds without a strong hand</dt><dd><i style="--v: 64"></i>+64</dd>
      <dt>Raises most hands and bets whenever Turing checks</dt><dd><i style="--v: 52"></i>+52</dd>
      <dt>Plays only strong hands</dt><dd><i style="--v: 42"></i>+42</dd>
      <dt>Plays by pot odds</dt><dd><i style="--v: 27"></i>+27</dd>
      <dt>Follows a few simple rules</dt><dd><i style="--v: 16"></i>+16</dd>
    </dl>
  </div>
  <figcaption class="caption">Big blinds per 100 hands. Simulated with the version in the game today, 3,200 hands against each opponent, 100 big blinds deep.</figcaption>
</figure>

Someone who calls everything loses almost nineteen full stacks every hundred hands. Someone who plays only strong hands loses less than half of one. The less you give away, the less there is to win from you. Against a copy of itself that doesn't watch, Turing breaks even.

The one thing Turing never gets to see is your cards.

### On Chipzen

Turing also plays in public. [Chipzen](https://chipzen.ai) is an arena where people enter bots they have built, with a new season every week. A bot has five seconds for each decision, the blinds keep going up, and a match lasts until one side has all the chips.

[Season 19](https://chipzen.ai/season/19) had 36 bots. Turing played in the Gold league, the upper of two, and finished fifth out of sixteen with nine wins and six losses. That took it to the playoffs, where it lost in the quarterfinals to the bot that went on to win the season. It did this with 32 groups.

### What still beats it

There is plenty left to improve. The hardest test is an opponent that knows, at every moment, exactly which hands Turing could be holding, and picks the best reply to all of them. In simulation it wins about 185 big blinds per hundred hands. Before Turing solved hands as it played, that was 404.

And it only knows how to play one opponent. When it joins the other five at the big table, it plays the same shared strategy they do.

## Friends

Open a room and send the link to your friends; opening it is all they have to do. Two of you is enough to start, and there's room for ten.

{% include figure.liquid path="assets/img/poker/friends.png" class="pk" avoid_scaling=true zoomable=true alt="One hand on three phones, each showing only its owner's cards." caption="One flop, three phones. Maya needs one more heart for the best flush, and Leo and Yuki have each made three of a kind. Sam has folded, and is enjoying it." %}

The cards are dealt on the server, and each phone is sent its owner's two cards and nobody else's. That includes the phone of whoever opened the room.

When the money is all in and the cards are up, you can agree to run it twice. If your phone rings or the screen locks, your seat and your chips are kept for you.

## A thousand chips a day

Everyone gets 1,000 chips a day, and the question is who ends the day with the most. The leaderboard has one name each for today, this week, this month and all time, and sometimes it's a bot's. If you lose everything, you'll have another 1,000 tomorrow. Games against Turing are played with practice chips, so you can lose to it as often as you like.

## Made of code

Apart from its icons, the game contains no image files and no sound files. The faces, cards and chips are drawn by code, and the sounds of dealing and betting are computed as they play. There is no framework and no bundler. The same rules run in your browser when you practice and on Cloudflare when it counts.

The [code](https://github.com/meiling0131/Poker) is on GitHub, together with [the notes on how Turing was trained](https://github.com/meiling0131/Poker/blob/main/tools/turing/README.md). Sicheng Li built the balances on the server and the leaderboard ([merlin-poker](https://github.com/sudo-sc/merlin-poker)).

<p class="pk-go"><a class="pk-seat" href="https://verve.vpoker.workers.dev">Take a seat</a></p>
