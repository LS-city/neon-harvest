# NEON HARVEST

A social 2D cyberpunk world. Collect and build PC parts, work shifts at The Glitch, Cyber Buys & More and The Third Eye, duel in The Grid, play Companion Clash (an original JRPG starring you and your companion), hang out in the Gamers Den (an anime & gamer bar with booths, a themed menu, a jukebox, event boards and Den Crew shifts) and fight in The Void cabinet inside it, show off cars at the Car Display, and redeem real-life rewards at Smacked Shop.

**Play:** https://ls-city.github.io/neon-harvest/

Multiplayer, accounts and saving run on [Firebase](https://firebase.google.com) (free plan). Until a Firebase project is connected, the game runs in solo mode.

## Connect Firebase (one time, about 10 minutes)

1. **Create the project.** Go to <https://console.firebase.google.com>, click **Create a project**, name it (for example `neon-harvest`), and finish the wizard. Google Analytics is optional.
2. **Add a web app.** On the project home page click the **</>** (Web) icon, give it a nickname, skip Hosting, and click **Register app**. Copy the `firebaseConfig` values it shows.
3. **Turn on sign-in.** Go to **Build → Authentication → Get started → Sign-in method** and enable **Google** and **Email/Password**.
4. **Allow this website.** Still in Authentication, open **Settings → Authorized domains → Add domain** and add `ls-city.github.io`.
5. **Create Firestore.** Go to **Build → Firestore Database → Create database**, pick a location, start in **production mode**. Then open the **Rules** tab, replace everything with the contents of [`firestore.rules`](firestore.rules), and click **Publish**.
6. **Create Realtime Database.** Go to **Build → Realtime Database → Create database**, pick a location, start in **locked mode**. Open the **Rules** tab, replace everything with [`database.rules.json`](database.rules.json), and click **Publish**. Copy the database URL shown at the top (it ends in `firebasedatabase.app` or `firebaseio.com`).
7. **Paste the config.** Edit [`firebase-config.js`](firebase-config.js) and replace the `YOUR_...` values with your web app config, including `databaseURL` from step 6. Commit the change. GitHub Pages updates within a minute or two.

The config values are safe to publish. Access is controlled by the security rules.

## Adults only (21+)

After signing in, each new account confirms its date of birth once. Only "confirmed 21+" and the time are saved (in `data/users/{uid}/agecheck`, private to that player), never the birth date. Anyone under 21 is shown a message and can only sign out. This is a self-confirmation, so also check a photo ID at every Smacked Shop pickup.

## Owner powers

`NH_OWNER_EMAIL` in `firebase-config.js` is the only account that can stock Smacked Shop, verify pickup codes, and claim the name **Rassir**. Sign in with **Continue with Google** using that address. Email/password accounts don't count until their email is verified, so nobody can register your address and take over the shop.

## MyDex

MyDex Hub is a Metro stop. Players get a card, 100 animated badges, encounters, the Badge Vault and the Badge Forge. Everything lives in the `md*` collections in Firestore, and the rules that protect it are in `firestore.rules`. **After updating the game, publish `firestore.rules` again** or MyDex will show a setup notice. Partners can request Neon Row Specials (digital items the owner designs in Admin → Neon Row) and list them as rewards that land in a player's Stash instantly; this needs the `rowdigi` and `rowreqs` rules. Neon Row partners get a 📊 Insights tab (anonymous visit counts, busiest hours, most-redeemed rewards), and Data Sim can hire Neon Row Store scouts that turn those numbers into Data Boxes and reports; this needs the `rowvisits` rules in `firestore.rules`. Players can customize forged badges from their Vault (name, color, frame, trim, animations); the rules keep each badge's item art, rarity and category locked. The customize fee is set in MyDex admin → Forge.

The owner account gets an Admin tab inside MyDex (also on the board at MyDex Hub and in Admin Panel). It controls players, suspensions, pictures, official badges, Forge prices, venues, spots, reports and the notice banner.

## Files

| File | What it is |
|---|---|
| `index.html` | The game |
| `mydex.html` | MyDex, opened inside the game |
| `nh-firebase.js` | Connects the game to Firebase: sign-in screen, saves, live multiplayer, shop photo uploads |
| `firebase-config.js` | Your Firebase project settings and owner email |
| `firestore.rules` | Who can read and write saves, shops, trades and duels |
| `database.rules.json` | Rules for live player positions and multiplayer events |
| `build.py` | Rebuilds `index.html` from the claude.ai version of the game |

## The Blocks (the base defense core)

Every runner owns a block: a Neon Row style street with 8 lots and 8 firewall gate posts between the west end, where hacker drones fly in, and their print farm. Ride the Metro to **The Blocks** (or use the THE BLOCKS door in the Harvest Homes lobby).

- **Storefront towers.** Walk up to a lot and press E to build a storefront tower. Each one has a turret on its awning: Pulse Arcade (chips), Cryo Café (fans), Laser Lounge (GPUs), Tesla Bar (PSUs and power cells), Overclock Lab (processors), Spotlight Cinema (cameras), Decoy Bodega (drives and RAM). Your best rarity of each part type sets the turret's Mk tier, and how many you own sets how many you can build.
- **Every part counts.** Motherboards add firewall gates (2 to 8), screens add turret range, quantum cores shield the farm, and every part powers your Drone Bay (tougher raid drones).
- **Installs.** Every storefront has a 🔫 weapon mount (any weapon from your stash, fires on its own in the weapon's style: splash, chain, pierce, slow or heavy hits) and a 🖥 window rig slot for a Workbench build that fits that building (Gaming PCs → Pulse Arcade, Home Servers → Cryo Café, Streaming/Quantum Rigs → Laser Lounge, mining rigs → Tesla Bar, Cyberdecks/Netrunner → Overclock Lab, Recon Drones → Spotlight Cinema, Retro Terminals/phones → Decoy Bodega). The rig's Mk gives +20% to +70%. Installed items leave the stash until uninstalled.
- **Live destruction.** During every raid (yours, theirs, simulations), drones that get through set storefronts on fire with explosions, broken gates blow into rubble and citizens get knocked out. Raiders see the wreckage they caused after the raid.
- **Mechs on offense.** When you raid a block, send your mech army down the ground lane next to your drones (buttons or M). They shoot gates and defending mechs, Frost Sprites freeze turrets, Medic Pods heal your mechs. Destroyed mechs come home wrecked.
- **Building weapons.** A mounted weapon becomes a real emplacement bolted to the storefront wall, picked by weapon type: Autocannon (tracers, shell casings), Gatling Nest (spinning barrels), Scatter Cannon, Rail Lance (charging rails, armor-piercing beam), Rocket Pod (real rockets with smoke trails, splash), Flame Cannon, Arc Spire (tesla coil, chain lightning), Cryo Cannon (slows) and Sweeper Arm (hydraulic arm swinging melee weapons). Trim lights change with the storefront's Mk.
- **Workbench → 🏙 Base Items.** One tab that explains every base item: which rigs power which storefront (with build buttons), which emplacement each weapon becomes (animated previews), and the mech army (step-by-step guide, parts you have vs need, build mechs right from the bench).
- **Tiny mech army.** The Mech Bay by the print farm builds tiny mechs from parts: Scrap Gunner, Volt Lancer, Frost Sprite, Rocket Rhino and Medic Pod (Mk from part rarity, 4 to 12 slots). They patrol the street and fight in every raid, including offline defenses. Drones shoot back; wrecked mechs need a chip repair.
- **Make it yours.** Every storefront gets its own sign, any Neon Row building style and any neon color. The block board sets the block name on the arch, the neon trim and the street. Upgrade storefronts and gates with chips (permanent).
- **Nightly hack raid.** Once per real day, 10 waves of drones hit your block while you're out on the street. F or tap shoots with what's in your hand, E at a storefront boosts it, E at a gate repairs it for ⚡, and X drops an EMP Burst. Pays protected chips, credits, XP and scrap parts. Wins raise your threat level and build a win streak.
- **Raids.** From the block board, raid another player's block or a daily rival crew. Build a drone squad, pick a lane (high, middle, low), send drones, and shoot their gates to help. Stars and trophies come from how much of their vault you drain. The first 8 raids a day pay loot the game creates, so nobody loses real chips or parts.
- **Raid simulator.** Block board → 🧪 Raid simulator: test your block against a nightly raid (any threat level and condition) or a player raid (pick the raider's trophies). Get an instant report (damage by storefront, weapon mount and mech; leaks by wave and lane; gate breaks; tips on what to fix) or watch it on your street at 1×, 2× or 3× speed (switchable while it plays). No rewards, no damage, no wrecked mechs.
- **Coming home to the damage.** If your block gets broken while you're away (or you lose the nightly raid), it's on fire: smoke, broken signs, police tape, a cracked street, rubble and knocked-out citizens. Walk it and press E to clean up (+chips, +XP), then use Revenge from the defense log.
- **Records.** Trophies, raid wins and losses, defenses held and broken, and nightly wins and losses, on a trophy board. Blocks and records are published on each player's `homes` document as `bd`. Raids on other players are logged in `bdRaids` (rule already in `firestore.rules`).

## Idle mode

Send your runner off to work, dig, party or live a day in the city on their own.

- **Variety:** "Live a day in the city" deals activities like a shuffled deck, so every activity comes up once before any repeat, and nothing from the last five comes back right away (remembered across idle sessions). Building rigs rotates through every rig type it can build instead of the same one each time. Window shopping, drinks, club items and party spots don't repeat right away either.
- **Never starts a new game:** in 12/11 the runner picks CONTINUE on the title screen and answers NO to "start over"; in Companion Clash it picks Continue and "Keep my adventure". If there's no save yet, the runner skips that game instead of starting one.

## Style my MyDex

Players pick a picture, one of 14 card backgrounds (or an uploaded image), one of 14 neon colors, one of 11 card frames (most animated: neon pulse, rainbow, circuit run, lock-on, glitch, fire, double line, holo sweep, orbit) and one of 6 name effects. The color, frame and name effect are saved on the public card, so other players see them.

## Harvest Fight Card (MyDex → Fight tab)

A fight card for fighting game players. Players list the platforms they play on (PC, Xbox, Nintendo, PlayStation) and up to 12 fighting games, each with the username they use in that game and an optional main.

- **Find players** searches every fight card by name or in-game username, and filters by game and platform.
- **My fighters**: save other players' cards so you can always find them.
- **Fight requests**: challenge a player in one of their games. They accept or decline. After the matches, both players pick the winner. If they pick different winners the fight shows as disputed until they agree; only an agreed result counts toward a player's record.
- **Fight badge**: forge your fight card into a badge for your vault, and send a copy to each player you've finished a fight with. They approve it like any badge request. The badge shows the player's name, their first game's username and their record when it was forged.
- **Customize fight badges**: any fight card badge you own (your own or one you collected) can be restyled in the vault like a forged badge: color, frame, trim, frame animation, lens backdrop and sparkle. Its name and the player's name, username and record stay locked.
- **Fight badge display**: up to 6 fight card badges shown on your fight card, picked from the card's slots or with "Show on my fight card" in the vault. Other players see them.
- **Background picture fit**: fight card pictures are saved uncropped. Pick Fill the card (with Top, Center or Bottom focus) or Show whole picture, or reuse your MyDex background.
- **Fight cards vault section**: the Vault has a Fight cards filter with your own fight badge and every one you've collected; tap one to see its details or open that player's fight card.
- Players can turn off fight requests, and MyDex blocks still apply.
- **Style my fight card**: a picture (or the MyDex picture), one of the 14 card backgrounds or an uploaded image, one of 14 neon colors, one of 11 card frames and a name effect. Everyone who finds the card sees the style; the owner can remove a picture or background that breaks the rules.

This needs the `hfcCards`, `hfcFights` and `hfcResults` rules and the updated `mdBadges` rule in `firestore.rules`. **Publish `firestore.rules` again after updating**, or the Fight tab can't save.

## Cyber Soldier Card (MyDex → Soldier tab)

The same system as the Harvest Fight Card, for first- and third-person shooter players (Call of Duty, Warzone, Gears of War, Marvel Rivals, Fortnite, Apex Legends, VALORANT, Counter-Strike 2, Overwatch 2, Halo Infinite, Rainbow Six Siege, Battlefield, Destiny 2, THE FINALS, or any other game).

- Soldier card with platforms, up to 12 games, in-game usernames and a main hero, class or loadout.
- Find players, save cards to My squad, match requests where both players agree on the winner, and a public win-loss record.
- Soldier badges (crosshair) that show the player's name, username and record; a Soldier cards vault section; a 6-slot badge display; customizing like forged badges.
- Style my soldier card: picture, 14 backgrounds or an uploaded picture (fill/whole picture and focus), 14 neon colors, 11 frames and 6 name effects.

Data lives in its own collections (`cscCards`, `cscMatches`, `cscResults`) with the same rules as the fight card ones, plus a `soldier` badge kind. **Publish `firestore.rules` after updating.**

## Neon Row: cart, pickup or delivery, messages

- **App view:** a 🛍 Neon Row tab for every player (Stores, 🛒 Cart, 🎟 Codes from every store, 💬 Chat). Store partners keep a 🧾 My store tab with 📦 Orders, 💬 Messages, 🎁 Rewards and 💸 Pay NRC.
- **Cart:** ＋ Add / − / ＋ under each reward, then Checkout. Every unit still becomes its own `rowcodes` code (the rules check one code at a time), tagged with `ful` (`pickup` or `delivery`), `when`, `where`, `msg`, `grp` (order id) and `gn` (items in the order).
- **Delivery:** each store turns it on in Manage my store → 🚚 Pickup & delivery (`rowin/{slot}.deliv` and `dnote`). Delivery orders carry the address; the store marks them ✓ Delivered.
- **Messages:** `rowchat/{slot}/threads/{playerId}`, one thread per player per store, readable only by that player, that store's partner and the owner. Players write as `p`, stores as `s`; `pu`/`su` are unread counts.
- **Rules:** the `rowin` keys now include `deliv` and `dnote`, and there's a new `rowchat` block in [`firestore.rules`](firestore.rules).

## DCC member cards (NFC / QR)

Physical Data Collectors Club cards that Neon Row stores tap to check who's a member. Page: [`dcc.html`](dcc.html).

- **What's on the card:** a link like `https://ls-city.github.io/neon-harvest/dcc.html?c=K7M2QX9PLA`. The ID is random and stored in `dcccards/{id}` (`uid`, `name`, `at`, `off`). No private info is on the card.
- **Tap result for anyone:** the member's name, symbol, and a green "Active DCC member · paid through" or red "Not an active member". Status comes live from `dcc/{uid}` (the Admin Panel's Members tab), so the 30-day renewals and expirations show up right away.
- **Neon Row partners signed in** (same account as the game): also the member's MyDex photo to match the face, and that store's ready pickups with a **Picked up** button.
- **Owner:** every Neon Row store plus Smacked Shop pickups. Opening `dcc.html` with no card ID is the **card station**: search a member, **Issue card**, **Write to NFC card** (Chrome on Android, blank NTAG213/215/216), copy the link, print the QR code, or **Replace card** (the old card then says "Don't accept it"). Admin Panel → 💳 DCC cards opens it.
- The member tapping their own card sees their own waiting pickups.
- **Rules:** add the `dcccards` block and the `allow get: if true;` line in `dcc/{uid}` from [`firestore.rules`](firestore.rules) to the live rules (edit them in the console; don't paste the whole file).
- **Lock after writing:** the station's **🔒 Lock card** button makes the card read-only for good (Chrome on Android), so nobody can rewrite it with a fake link. Locked cards are marked `locked` in `dcccards`.
- **Photo required:** the station won't issue or replace a card until the member has a photo on their MyDex card.
- **ID info:** in the station, open a member and add their real name and date of birth (plus "I checked their photo ID"). Stored in `dccid/{uid}`. Signed-in Neon Row staff, the owner and the member see it when the card is tapped, with their age and a green 21+ or red UNDER 21. Never store ID numbers.
- **Tap log:** every check by signed-in store staff or the owner is saved in `dcctaps`. The station shows each member's recent taps and **⚠ Card alerts** when one card is checked at two different stores within 30 minutes (a possible copy) or a turned-off card is used.
- **Staff registration:** when a store partner signs in on `dcc.html`, it writes `rowstaff/{uid}` with their store slot. The rules only count it while that store's rent is paid.
- **Rules for these (Dec 2026):** add the `rowstaff` block, the `isStaff()` function, and the `dccid` and `dcctaps` blocks from [`firestore.rules`](firestore.rules) to the live rules, right after the `match /row/{slot}` block (it uses `isPartner()`). Then click Publish.
- Cheap NTAG chips can be copied, which is why staff check the photo. Secure NTAG 424 DNA chips can come later, once memberships move to a server.

## Smacked Shop rewards and profit

- **Reward Points (RP)** are the only way to pay at Smacked Shop. Only Data Collectors Club members earn them, and only from work: bar, store, club and noodle shifts, the assembly line, Courier Hub package runs, story quests, and Harvest Moon, a 10-chapter detective psychological horror story. Parts orders, rig commissions and credits from miners, duels, the Void, gifts, trades and selling parts never turn into points, and points can't be traded or gifted.
- **Monthly reward limit.** When you stock an item, enter what it costs you in dollars. Each member can redeem at most $14 of real cost per calendar month (UTC) by default. This limit is checked by the Firestore rules, not just the game, so even a player who cheats their point balance can't take more than the limit.
- **Profit settings** (Smacked Shop → Owner tools → Profit settings) let you change the monthly limit, how many points equal $1, and the daily point limit. Membership is donate-what-you-want (players see "Donate what you want to help the creator"); the price field there is only the typical donation you expect, used to estimate your worst-case profit per member. Keep the monthly limit well below what members usually donate.
- Items stocked before this update have no cost yet and show "Not priced yet" until you edit them and enter what they cost you.
- Cancelled redemptions refund the points but still count toward that month's limit.

**After updating, paste the new [`firestore.rules`](firestore.rules) into Firebase (Firestore Database → Rules → Publish).** Until you do, the monthly limit is only checked by the game.

## Notes

- Each player's game runs in their own browser, so combat damage, balances and trades are checked by the players' games rather than a server. The rules stop players from editing each other's saves, but a determined cheater could still inflate their own numbers, including Reward Points. The monthly limit caps what that can cost you; still review Smacked Shop redemptions before handing over real items.
- Firebase's free plan covers roughly 100 players online at once and 50,000 database reads a day, which is plenty for a community game. The console shows usage under **Usage and billing**.
- This `index.html` is now the main version of the game. `build.py` rebuilds it from the older claude.ai copy, which doesn't have Reward Points, so don't run it unless that copy is updated first.

## Next step: automatic memberships (needs Firebase's pay-as-you-go plan)

Members donate what they want through Cash App or PayPal, and memberships are still switched on by hand in the Admin Panel. To make them automatic and to move balances onto a server:

1. Upgrade the Firebase project to the **Blaze** (pay-as-you-go) plan and set a budget alert.
2. Create a **Stripe** account and a pay-what-you-want donation link (Stripe Payment Links support "customer chooses price").
3. Add a Cloud Function that receives Stripe's payment events and writes `dcc/{uid}` (on, and `until` set one month after the donation).
4. Move Reward Point earning and redemption into Cloud Functions so the server, not the browser, keeps the balance.
