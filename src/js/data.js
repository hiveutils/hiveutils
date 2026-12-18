const ICONS="Bucko,Precise,Looker,Brave,Exhausted,Vector,Honey,Hasty,Shocked,Rage,Frosty,Bear,Ninja,Spicy,Digital,Bomber,Rascal,Crimson,Fire,Cool,Riley,Tadpole,Bubble,Baby,Demon,Rad,Windy,Buoyant,Stubborn,Gummy,Vicious,Diamond,Carpenter,Festive,Fuzzy,Puppy,Demo,Cobalt,Tabby,Photon,Commander,Shy,Lion,Music,Basic,Bumble";
const COMBOS=`Battle Momentum|Haste grants +2% Bee Attack Speed per stack||Hasty.1.1,Ninja.1.2,Lion.1.3|Stinger × 5
Jugglers|Fetch lobs Buzz Bomb||Bomber.1.1,Puppy.1.2,Bomber.1.3|Atomic Treat
Detonation Team|+1 Max Bomb Combo Stacks||Commander.1.2,Demo.2.1,Bomber.2.2|Micro-Converter × 5
Honey Fountain|Honey Marks lob Honey Gift when first activated||Carpenter.1.1,Stubborn.2.1,Honey.2.2|Oil × 3
Colors Of The World Unite|Red and Blue Pulse each lob a Colorless Pulse; +25% Pulse Pollen; +25% Instant Pulse Conversion||Crimson.1.2,Demo.2.1,Lion.2.2,Cobalt.3.2|Super Smoothie
Mythic Trio|+5% Mythic Bee Pollen||Tadpole.1.2,Vector.2.1,Spicy.3.2|Super Smoothie
Snowball Fighters|+20% chance for Blue Bomb to lob Blue Bomb||Bumble.1.1,Frosty.2.1,Ninja.3.1|Blue Extract × 3
Molotovers|+20% chance for Red Bomb to lob Red Bomb||Rascal.1.2,Demo.2.1,Demon.3.2|Loaded Dice
Limit Breakers|+1 Max Color Boost Stacks||Diamond.1.1,Windy.1.2,Shy.2.1|Glitter
Locked In|+1 Max Focus Stacks||Looker.1.1,Photon.2.1,Precise.3.2|Tropical Drink
Flow State|+10% Focus Duration|Energy|Music*.1.2,Commander*.2.1,Looker*.3.1|Purple Potion
Cat Nap|+25% Tabby Bee Pollen; Tabby Love lobs 2 Inspires||Stubborn*.1.1,Exhausted*.1.2,Tabby*.2.2|Night Bell
Malice|+25% Unique Instant Bomb Conversion||Demon.1.2,Vicious.1.3,Demon.2.1|Stinger × 10
Rare Squad|+20% Rare Bee Pollen||Brave.1.1,Cool.2.1,Stubborn.3.1,Rad.4.1,Looker.5.1|Star Jelly
Epic Squad|+20% Epic Bee Pollen||Bubble.1.1,Riley.2.1,Honey.3.1,Bucko.4.1,Fire.5.1|Star Jelly
Legendary Squad|+20% Legendary Bee Pollen||Music.1.1,Lion.2.1,Baby.3.1,Ninja.4.1,Carpenter.5.1|Star Jelly
Basic Squad|+20% Basic Bee Pollen||Basic.1.1,Basic.2.1,Basic.3.1,Basic.4.1,Basic.5.1|Star Jelly
Gummy Force|+5% Honey Per Goo; Bombs lob Globs||Commander*.1.2,Precise*.1.3,Bomber*.2.1,Gummy*.2.3|Glue × 3
The Radicals|+1 Max Red Boost Stacks||Rad.1.1,Rad.1.2,Rad.1.3,Riley.2.2|Red Extract × 3
The Non-Chalanters|+1 Max Blue Boost Stacks||Bucko.1.2,Cool.2.1,Cool.2.2,Cool.2.3|Blue Extract × 3
Hot Potato|Fuzz Bombs lob Inferno||Demon*.1.2,Fire*.2.1,Fuzzy*.2.2,Demon*.3.2|Red Extract × 3
Ray Of Light|Beamstorm fully Pollinates hit flowers||Fuzzy.1.1,Photon*.1.2,Fuzzy.1.3|Glue × 2
The Observed|+10% Critical Power||Basic.1.1,Looker.1.2,Looker.2.1|Oil × 2
The Defenders|+2 Rare Bee Attack||Brave.1.2,Basic.2.1,Brave.2.2|Stinger × 5
Peekaboo|Baby Love lobs Buzz Bomb||Shocked.1.2,Baby.2.1,Looker.3.1|Field Dice × 5
Traffic Jam|+1 Max Rage Stacks||Rage.1.2,Stubborn.2.1,Stubborn.2.2|Strawberry × 50
Hot Air Balloon|x1.2 Hive Balloon Convert Rate||Demon*.1.1,Fire*.1.2,Buoyant.2.2,Fire*.3.2|Red Balloon × 3
The Infants|+10% Baby Love Duration||Puppy*.1.1,Tadpole*.1.2,Baby*.1.3|Star Jelly
The Synthesizers|+10% Melody Duration||Digital.1.3,Music.2.1,Music.2.2,Cool.3.1|Micro-Converter × 5
Triangle Trap|Enemies caught in a Triangulate are Impaled||Vector.1.1,Vicious.2.1,Vector.2.2,Vector.3.1|Stinger × 10
Pyronado|Flames hit by Tornado lob Red Bombs||Demon.1.1,Windy.2.1,Fire.2.2,Spicy.3.1|Atomic Treat
Explosively Cool|+10% chance for Blue Boost to lob Buzz Bomb||Cool.1.2,Bomber.2.1,Cool.3.2|Blue Extract × 2
Call of The Pride|Scratch causes every Lion Bee to lob a Buzz Bomb+||Lion.1.1,Tabby.2.1,Lion.3.2|Smooth Dice × 3
Tis The Season|Festive Gift lobs Snowflakes (during Beesmas Only)||Frosty*.1.2,Frosty*.2.1,Festive*.2.2,Frosty*.3.2|Snowflake × 10
Wish Upon A Star|Melody has a 25% chance to spawn a Shooting Star||Music*.1.2,Music*.1.3,Music*.2.1|Glitter
Timmy's Wish|Lion Bees have a 10% chance to spawn a Shooting Star when gathering||Lion*.1.1,Lion*.2.1,Lion*.2.2|Star Jelly
Wishful Wealth|Honey Gifts spawns a Shooting Star||Honey*.1.1,Honey*.2.1,Honey*.3.2|Honeysuckle × 50
Fervent Wish|Dark Flames have a 5-10% chance to summon a Shooting Star when spawned (chance increases with bee lvl)|Ability Rate|Fire*.1.2,Spicy*.1.3,Diamond*.2.1,Spicy*.3.2|Caustic Wax
Floating Wish|Hitting a Balloon with a Tidal Wave spawns a Shooting Star|Ability Rate|Tadpole*.1.1,Buoyant*.1.3,Bumble*.2.1,Shocked*.2.2|Black Balloon
Leader's Wish|Every 40th Collector Swing spawns a Shooting Star||Carpenter*.1.1,Bucko*.1.2,Commander*.2.2,Lion*.3.1,Riley*.3.2|Glue × 3
Chubby Cheeks|+25% Capacity||Bumble*.1.2,Bumble*.2.1,Bumble*.3.2|Blue Extract × 3
Mischief Maker|Defeating an enemy on a field lobs a Red Bomb||Rascal.1.1,Rascal.1.2,Rascal.2.1|Red Balloon
Swift Scooper|+10% Collector Speed||Hasty.1.3,Hasty.2.1,Hasty.2.2|Oil × 3
Crater Conversion|+50% Unique Instant Buzz Bomb Conversion||Exhausted.1.1,Demo.2.1,Exhausted.3.1,Demo.4.1|Enzymes × 5
Myth-O-Logy|x1.1 Capacity; Mythic Bees have a 5% chance to lob copies of their ability when spawning an Ability Token||Precise.1.2,Tadpole.1.3,Fuzzy.2.1,Vector.2.3,Buoyant.3.2,Spicy.3.3|Super Smoothie
Traitor|Bubbles have a 10% chance to lob Red Bomb||Demon.1.2,Riley.2.1,Bubble.3.1|Hard Wax × 3
Cayennester|x1.1 Red Field Capacity||Spicy.1.1,Bumble.1.2,Spicy.1.3|Red Balloon × 3
Tough Crowd|Focus has a 20% chance to lob Rage||Looker.1.1,Commander.2.1,Rage.3.2|Stinger × 5
Microboosters|+5% Pollen||Cool.1.2,Basic.2.1,Rad.3.2|Field Dice × 3
Bumble Buddies|+10% Capacity||Bumble.1.1,Basic.2.1,Bumble.3.1|Pink Balloon × 3
Sillies|+25% Capacity||Rascal.1.1,Basic.2.1,Bumble.3.1,Bubble.3.2|Jelly Beans × 5
TNT Time|+20% Bomb Pollen||Bomber.1.3,Bomber.2.1,Demo.2.2|Oil × 3
Red Handed|+20% Red Field Capacity||Bumble.1.1,Shy.1.2,Shy.2.1|Red Extract × 3
Big Jug|+20% White Field Capacity||Carpenter.1.1,Bumble.2.1,Bomber.3.2|Tropical Drink
Flower Power|Blooms may summon a Shooting Star. Chance increases with Bloom level.||Shy*.1.1,Fuzzy*.1.2,Baby*.2.1,Fuzzy*.3.1,Shy*.3.2|Bloom Shaker × 3
Teddy Toss|Bear Morph lobs Inspire||Shy*.1.2,Exhausted*.2.1,Bear*.2.2,Baby*.3.2|Jelly Beans × 10
Furry Frenzy|+20% chance for Buzz Bomb to lob Buzz Bomb||Fuzzy.1.1,Bear.2.1,Lion.3.1|Bloom Shaker
Frisbee Team|+20% chance for Blue Boost to lob Buzz Bomb||Bucko.1.1,Commander.2.1,Puppy.3.1|Atomic Treat
Big Snowman|+20% Blue Field Capacity||Looker.1.2,Frosty.2.1,Frosty.2.2|Soft Wax × 3
Hateful Heart|+20% Red Field Capacity||Bumble.1.2,Demon.2.1,Demon.2.2|Micro-Converter × 5
Secret Assault|Ninja Bees have a 50% chance to lob Blue Bomb when gathering||Ninja.1.1,Ninja.1.2,Ninja.2.2|Stinger × 5
Unbelievable Bloat|+20% Capacity||Shocked.1.2,Bumble.2.1,Bumble.2.2,Shocked.3.2|Pink Balloon × 3
Sensei's Speed|+100% Brave Bee Attack Speed; +25% Brave Bee Movespeed; +2 Brave Bee Attack||Brave.1.1,Ninja.2.1,Brave.3.1|Stinger × 5
Unexpected Surprise|+25% Capacity||Shy*.1.2,Buoyant.2.1,Shocked*.3.2|White Balloon
Inciner-Hate|+20% Unique Instant Conversion||Demon.1.1,Demon.1.2,Photon.1.3|Micro-Converter × 5
Soda Sippers|+5% Refreshing Nectar|Convert Rate|Bubble.1.2,Stubborn.1.3,Fuzzy.2.1|Refreshing Vial
Pre-Workout|+5% Invigorating Nectar|Attack|Fuzzy.1.1,Rage.2.1,Lion.2.2|Invigorating Vial
Meal Replacement|+5% Satisfying Nectar|Convert Rate|Rad.1.1,Honey.1.2,Fuzzy.2.2|Satisfying Vial
Brilliant Blend|+5% Motivating Nectar|Ability Rate|Fuzzy.1.3,Commander.2.1,Diamond.2.2|Motivating Vial
Sleepy-Time Tea|+5% Comforting Nectar|Convert Rate|Exhausted.1.1,Fuzzy.1.2,Baby.1.3|Night Bell
Nectar Of The Gods|+5% Nectar|Convert Rate|Shy*.1.1,Fuzzy*.2.1,Shy*.3.1|Nectar Shower Vial
King Of Fighters|+1 Bee Attack|Attack|Brave*.1.1,Rage*.1.2,Lion*.1.3|Stinger × 10
Red Team Go!|+15% Red Pollen||Rad.1.2,Rascal.2.1,Riley.3.2|Blue Extract × 3
Blue Team Go!|+15% Blue Pollen||Bucko.1.1,Bumble.2.1,Cool.3.1|Blue Extract × 3
The Undyed|+10% White Pollen||Hasty.1.2,Brave.2.1,Bomber.3.2|Gumdrops × 5
The Handsome|Honey Gift has a 75% chance to lob Honey Gift||Honey.1.2,Honey.2.1,Honey.3.1|Honeysuckle × 25
Red Riches|+10% Red Pollen; +10% Honey From Tokens; Honey Gift lobs Red Boost|Convert Rate|Diamond.1.1,Diamond.2.1,Riley.3.2|Red Balloon × 3
Crystal Snowballs|+10% Convert Rate; +10% Blue Pollen; Honey Gift lobs Blue Bomb+|Convert Rate|Diamond.1.1,Diamond.1.2,Frosty.2.1|Glitter
Winds Of Wealth|Honey Gift lobs White Boost||Honey*.1.1,Windy*.1.2,Diamond*.1.3|Glitter
Hot Shot|+20% Unique Instant Red Conversion||Demon.1.1,Crimson.2.1,Precise.3.2|Red Extract × 3
Stuck In Our Ways|Pollen Marks lob Buzz Bomb+ when first activated||Stubborn.1.2,Demo.2.1,Stubborn.3.1|Glue
Popular Pupil|+20% Instant Blue Bomb Conversion||Cool.1.1,Cool.2.1,Cobalt.3.2|Blue Extract × 3
My Mixtape|Melody has a 5% chance to lob Inferno||Spicy.1.2,Fire.1.3,Music.2.1|Red Balloon × 3
Chain Of Stars|Inspire has a 25% chance to spawn a Shooting Star||Diamond*.1.1,Basic*.2.1,Photon*.3.1,Rad*.4.1|Star Jelly
Happy Cat|Scratch Pollinates flowers; Scratch lobs Inspire||Tabby*.1.2,Rascal*.2.1,Fuzzy*.2.2|Atomic Treat
Emboldening Song|Melody grants +25% Capacity||Buoyant.1.2,Bumble.1.3,Music.2.1|Whirligig × 5
Normies|+10% Pollen; +10% Capacity||Hasty.1.1,Stubborn.1.2,Bomber.1.3,Bumble.1.4,Brave.1.5|Field Dice × 5
Forest Fire|Bear Morphs grant +25% Unique Instant Conversion||Demon.1.1,Bear.2.1,Fire.3.1|Hard Wax × 3
Hyper Pop|Melody spawns 3 Bubbles on the field||Tadpole*.1.2,Stubborn*.1.3,Music*.2.1|Pink Balloon × 5
Melting Malice|+20% Unique Instant Conversion||Demon*.1.2,Demon*.2.1,Demon*.3.2|Hard Wax × 3
Red Buds|Blooms lob Red Boost||Riley.1.1,Rad.1.2,Shy.1.3|Bloom Shaker
Blue Buds|Blooms lob Blue Bomb+||Bucko.1.1,Bumble.1.2,Shy.1.3|Bloom Shaker
Buzz Buds|Blooms lob Buzz Bomb+||Shocked.1.1,Demo.1.2,Shy.1.3|Bloom Shaker
Sip Of Life|+5% Honey Per Goo; Bees have a 10% chance to lob Inspire when sipping from Planters|Gather Amount|Shy*.1.2,Gummy*.2.1,Shy*.3.2|Ticket Planter
The Three Kings|+10% Pollen; +10% Capacity||Lion.1.1,Lion.1.2,Lion.2.1|Pineapple × 100
Safari|+10% Pollen||Hasty.1.2,Looker.2.1,Shocked.3.2,Lion.4.1|Field Dice × 5
Little Legion|+1 Bee Attack||Stubborn.1.1,Brave.2.1,Hasty.2.2,Bomber.3.1|Stinger × 5
Epic Winners|Epic Bees have a 5% chance to lob Inspire when gathering||Frosty*.1.1,Commander*.2.1,Honey*.3.1,Exhausted*.4.1,Rage*.5.1|Star Jelly
Prairie Dogs|Fetch lobs Focus||Looker.1.1,Commander.1.2,Puppy.1.3|Atomic Treat
Tri-Top Triad|Triangulates spawn a Shooting Star for every Red or Blue Boost they collect||Bucko*.1.1,Vector*.2.1,Riley*.3.1|Purple Potion
Courage|+5 Brave Bee Attack||Brave.1.2,Brave.2.1,Brave.2.2,Brave.3.2|Stinger × 5
Lucky Stars|+10% Loot Luck||Diamond*.1.2,Festive*.2.1,Baby*.2.2,Honey*.3.2|Star Jelly
Rock Star|Melody grants +25% Super-Crit Power; Melody has a 50% chance to summon a Shooting Star|Critical Chance|Music*.1.2,Spicy*.1.3,Vector*.1.4,Music*.2.1,Music*.2.2|Star Jelly
Baby Hate|Baby Love grants +25% Unique Instant Conversion|Convert Rate|Demon.1.2,Baby.2.1,Demon.2.2|Stinger × 5
Melting Point|+20% Unique Instant Conversion|Convert Rate|Frosty.1.2,Honey.2.1,Demon.3.1|Soft Wax × 5
Evapor-Hate|Blue Boost grants +5% Unique Instant Conversion per Stack||Cool.1.1,Demon.2.1,Bucko.3.2|Micro-Converter × 5
Fusion Bomb|+20% Unique Instant Bomb Conversion; +20% Bomb Pollen||Bubble.1.1,Bomber.2.1,Fire.3.1|Swirled Wax
Lickity Split|+25% Unique Instant Bomb Conversion; Frogs lob Buzz Bomb+ when they lick a Balloon||Bomber.1.3,Tadpole.2.2,Demo.3.2,Buoyant.4.1|Black Balloon
Demo Derby|Haste lobs Buzz Bomb||Demo.1.3,Hasty.2.1,Demo.2.2,Hasty.2.3|Field Dice × 5
Distraction|Focus lobs Buzz Bomb||Demo.1.1,Demo.1.2,Looker.1.3,Looker.2.1|Field Dice × 5
Brave Bomber|Brave Bee lobs Buzz Bomb+ when Gathering||Brave.1.1,Demo.1.2,Demo.2.1,Brave.2.2|Field Dice × 5
Buzzble Buddies|Bubbles have a 5% chance to lob Buzz Bomb+||Demo.1.2,Bubble.2.1,Bubble.2.2,Demo.3.2|Field Dice × 5
Red Faction|+1 Max Red Boost Stacks||Precise*.1.1,Riley*.1.2,Rad*.2.2|Red Extract × 5
Static Fur|+25% Bee Gather Pollen; +25% Instant Bee Gather Conversion|Gather Amount|Lion.1.1,Fuzzy.2.1,Basic.3.2|Glue × 3
Quick Converters|x1.1 Convert Rate|Convert Rate|Brave.1.1,Diamond.1.2,Honey.1.3|Enzymes × 5
Bloat Buddies|+20% Capacity||Shocked.1.1,Bumble.2.1,Bubble.3.2|Blue Extract × 3
Viscous Bee|+1 Blue Bee Attack; Honey Mark lobs Blue Bomb+|Attack|Honey.1.2,Vicious.2.1,Honey.3.1|Stinger × 10
Money Mark|Pollen Marks lob Honey Gift when first activated||Honey.1.1,Stubborn.1.2,Honey.1.3|Honeysuckle × 10
Detonation Marks|Marks lob Buzz Bomb when first activated||Demo.1.2,Carpenter.2.1,Honey.2.2,Bomber.3.2|Micro-Converter × 5
The Diligent|+50% Unique Instant Bee Gather Conversion|Gather Amount|Fuzzy.1.1,Demon.1.2,Vector.1.3|Micro-Converter × 5
Getting Revenge|+10% White Pollen; +10% Red Pollen; +10% Unique Instant Conversion; -30% Blue Pollen||Precise.1.1,Vector.1.2,Bucko.2.1|Stinger × 10
Chain Of Command|Token Links lob Buzz Bomb||Commander*.1.2,Shocked*.2.1,Commander*.3.1|Tropical Drink
Anger Unmanagement|Rage grants +10% Critical Power per stack|Attack|Rage.1.1,Looker.1.2,Rage.1.3|Stinger × 5
The Furious|Rage grants +1% Super Crit Chance per stack|Critical Chance|Precise*.1.2,Rage*.2.1,Rage*.2.2|Hard Wax × 3
Candlestack|Bomb Combo grants +10% Flame Pollen per stack||Fire.1.1,Fire.1.2,Fire.1.3|Red Balloon
Better Off Alone|+10% Pollen; +10% Capacity; +10% Convert Rate||Diamond*.1.2,Lion*.2.1,Demon*.3.2|Star Jelly
Imploders|+10% Bomb Pollen; +10% Bubble Pollen||Bubble.1.2,Hasty.2.1,Commander.2.2|Field Dice × 5
Tri-Toss|+10% White Pollen; Buzz Bombs collected with Triangulate lob Buzz Bomb+||Demo.1.1,Vector.1.2,Commander.2.1|Loaded Dice
Goo Unit|+5% Honey Per Goo; +5% Honey From Tokens||Honey.1.1,Brave.2.1,Gummy.3.2|Gumdrops × 25
Bounce Brigade|+20% Lob Pollen; Lobs bounce once||Buoyant.1.2,Bomber.2.1,Demo.2.2,Precise.3.2|Jelly Beans × 5
Boundary Bouncers|+20% Lob Ability Pollen; Lobs bounce back into fields||Rascal.1.2,Carpenter.2.1,Exhausted.3.1|Jelly Beans × 5
The Pluckers|+10% Bubble Pollen; Catching a Bloom Petal spawns a Bubble on the field||Shy*.1.3,Tadpole.2.1,Tadpole.2.2,Stubborn*.3.1|Pink Balloon × 5
Super Rangers|Photon Bee learns Colorless Pulse; Colorless Pulse lobs Red and Blue Pulse; +25% Instant Pulse Conversion||Crimson*.1.2,Photon*.2.1,Cobalt*.3.2|Super Smoothie
Big Brothers|+10% Pollen; +10% Bee Attack||Ninja*.1.2,Baby*.2.1,Brave*.3.1|Stinger × 5
Feel The Force|+25% Bomb Pollen; +25% Unique Instant Bomb Conversion|Gather Amount|Lion.1.1,Bomber.2.1,Ninja.2.2|Micro-Converter × 5
The Kindlers|Catching a Bloom Petal spawns a Flame on the field|Gather Amount|Shy*.1.3,Carpenter*.2.1,Fire*.2.2|Red Balloon × 3
Rest Azured|+10% Blue Pollen; +10% Blue Bomb Pollen; +10% Bee Energy|Gather Amount|Ninja.1.1,Diamond.1.2,Exhausted.1.3|Night Bell
Spelunky Pup|Puppy Love lobs Treats||Honey.1.1,Puppy.2.1,Rascal.3.1|Atomic Treat
Petals in the Wind|Blooms have a 10%-100% chance to lob White Boost. Chance increases with Bloom Level.||Fuzzy*.1.1,Shy*.1.2,Windy*.2.2|Bloom Shaker
Natural Disaster|Tornado lobs Buzz Bombs+||Demo.1.1,Demon.2.1,Windy.2.2|Stinger × 5
Brilliant Bombs|+10% Blue Pollen; +10% Bomb Pollen; Honey Gift lobs Buzz Bomb+||Demo*.1.2,Bucko*.2.1,Diamond*.2.2|Glitter
Flames of Fury|+10% Flame Pollen; Inferno lobs Rage; Rage grants +10% Flame Pollen per stack|Critical Chance|Spicy*.1.1,Rage*.2.1,Spicy*.3.1|Red Balloon × 3
Bet It All On Boosts|+3 Max Color Boost Stacks; x0.5 Color Boost duration|Ability Rate|Riley*.1.1,Hasty*.2.1,Honey*.2.2,Bucko*.3.1|Atomic Treat
Fleeting Focus|+2 Max Focus Stacks; x0.5 Focus Duration|Ability Rate|Baby.1.1,Looker.2.1,Hasty.2.2|Whirligig × 5
The Sprinters|+2 Max Haste Stacks; x0.5 Haste Duration|Ability Rate|Shy.1.1,Ninja.1.2,Hasty.2.2|Whirligig × 5
Tenuous Collaboration|Color Boosts grant +1% Pollen per stack; x0.75 Color Boost Duration||Bucko.1.2,Cool.2.1,Rad.2.2,Riley.3.2|Purple Potion
Boosted Bombs|+10% Bomb Pollen; Buzz Bombs have a 25-75% chance to lob Red or Blue Boost at random. Chance scales with bee lvl.|Ability Rate|Bucko.1.2,Demo.2.1,Riley.3.2|Smooth Dice × 3
Balloon Barrage|+10% Bomb Pollen; +10% Lob Pollen; Hitting a Balloon with a Tidal Wave always lobs a Buzz Bomb+|Gather Amount|Bomber.1.1,Buoyant.2.1,Exhausted.3.2|Whirligig × 5
Epic Jugglers|+10% Lob Pollen; +10% Unique Lob Instant Conversion; +100% Epic Bee Ability Rate; Epic Bees lob Abilities instead of making Ability Tokens|Ability Rate|Shocked.1.1,Frosty.1.2,Exhausted.1.3,Commander.1.4|Loaded Dice
Gotta Go Fast|+1% Bee Movespeed; +5% Bee Attack Speed|Movespeed|Hasty.1.1,Ninja.2.1,Lion.3.2|Oil × 3
Blitzkrieg Pop|Haste lobs Buzz Bomb; Haste spawns a Bubble on the Field|Movespeed|Demo.1.2,Precise.1.3,Tadpole.2.1,Ninja.2.2,Hasty.3.2|Black Balloon
Fast Fetchers|+50% Lob Pollen; +25% Lob Speed|Movespeed|Hasty.1.2,Puppy.2.1,Demo.3.1|Oil × 3
Tiny Dancers|+50% Lob Pollen; -40% Lob Size|Gather Amount|Precise.1.2,Baby.2.1,Bomber.3.1|Tropical Drink
Rascal Traps|+10% Red Bomb Pollen; Blooms lob Red Bomb||Rascal.1.1,Shy.1.2,Basic.2.1|Bloom Shaker
Bluems|Blooms lob Blue Boost||Basic.1.2,Cool.2.1,Shy.2.2|Bloom Shaker
Honey Buds|+10% Honey From Tokens; Blooms lob Honey Gift||Stubborn.1.1,Honey.1.2,Shy.1.3|Enzymes × 3
Duping Dippers|Bees lob one of their abilities when sipping from a Planter|Ability Rate|Digital.1.2,Basic.2.1,Shy.2.2|Caustic Wax
Cosmic Coconuts|Catching a Coconut spawns a Shooting Star||Looker*.1.1,Fuzzy*.1.2,Carpenter*.1.3|Coconut × 10
Lobbing Links|Token Link lobs Buzz Bomb||Rage.1.3,Exhausted.2.1,Music.2.2,Shocked.3.3|Whirligig × 5
Blunter Gatherers|+10% Blue Pollen; +10% Bee Gather Pollen; +5% Blue Bee Attack|Gather Amount|Cool.1.1,Fuzzy.2.1,Bubble.3.2|Blue Extract × 3
Quick Converters|x1.2 Convert Rate at Hive|Convert Rate|Honey.1.2,Festive.2.1,Basic.2.2|Enzymes × 3
Loose Tooth|+1 Lion Bee Attack; Lion Bee has a tiny chance to lob a Stinger when attacking (increases with bee lvl)|Critical Chance|Shocked.1.2,Lion.2.1,Lion.2.2|Stinger × 10
Extra Oomphers|+25% Bomb Pollen||Ninja*.1.1,Rascal*.1.2,Frosty*.2.1|Hard Wax × 2
Liquid Gold|Golden Bubbles lob Honey Gift||Diamond*.1.1,Tadpole*.2.1,Honey*.2.2|Oil × 2
Leafy Landmines|Leaves lob Buzz Bomb||Bomber.1.1,Looker.1.2,Rascal.2.1|Jelly Beans × 3
Blue Barrage|+10% Blue Bomb Pollen; Balloons lobs Blue Bomb when hit by a Lob|Gather Amount|Buoyant.1.1,Demo.1.2,Buoyant.1.3|Blue Extract × 3
Instant Gratification|+10% White Pollen; +10% Unique Instant Conversion; +10% Honey From Instant Conversion|Instant Conversion|Honey*.1.2,Vector*.2.1,Precise*.2.2,Demon*.3.2|Caustic Wax
Pentamarks|+5% Mark Ability Pollen; Catching 5 of more Marks in a Triangulate spawns a Shooting Star|Gather Amount|Vector*.1.1,Stubborn*.1.2,Basic*.2.1,Hasty*.3.1,Vector*.3.2|Loaded Dice
Frog's Farewell|+10% Bubble Pollen; +10% Bomb Pollen; Frogs lob Blue Bomb+ when they despawn|Gather Amount|Tadpole.1.1,Tadpole.1.2,Tadpole.2.1,Bomber.2.2|Swirled Wax
Greyscale|+10% White Pollen; +10% White Field Capacity; +10% Bomb Pollen||Brave.1.2,Vector.2.1,Shy.3.1|Tropical Drink
Bullies|x1.2 Bomb Pollen; +10% Unique Instant Conversion; +10% Bee Attack; -25% Baby Love Duration|Attack|Rascal.1.1,Baby.2.1,Rascal.3.1|Stinger × 5
Yellow Magic Orchestra|Melody grants +10% Honey From Tokens; Melody has a 25% chance to lob Honey Gift||Hasty.1.2,Honey.1.3,Music.2.1|Enzymes × 3
Walk On The Wild Side|x1.1 Capacity; Haste grants +5% Pollen per Stack; -50% Haste Duration||Vicious*.1.2,Lion*.1.3,Spicy*.1.4,Music*.2.1,Ninja*.2.2|Caustic Wax
Forever Young|Basic Bees lob Inspire when gathering; x0.75 Pollen|Ability Rate|Basic*.1.2,Baby*.2.1,Basic*.2.2,Diamond*.2.3,Basic*.3.2|Swirled Wax
Boom, Boom, Boom, Boom!!|+10% Bomb Pollen; +10% Unique Instant Bomb Conversion; Bombs lob small copies of themselves||Commander*.1.1,Buoyant.2.1,Bomber*.3.2,Demo*.4.2|Black Balloon
Puddle Buddies|+10% Blue Field Capacity; +10% Blue Pollen||Bumble.1.3,Bubble.2.2,Tadpole.3.2,Cool.4.1|Blue Extract × 3
Knock On Wood|+10% Bomb Pollen; Catching a Coconut lobs a Buzz Bomb+||Carpenter.1.1,Commander.2.1,Basic.2.2|Coconut × 10
Furry Friends|+10% Event Bee Pollen; +10% Capacity||Tabby.1.2,Bear.2.1,Puppy.3.2|Smooth Dice
Wish Upon a Mark|+10% White Pollen; Standing in a Mark for 5 seconds spawns a Shooting Star||Stubborn*.1.1,Shocked*.1.2,Cool*.1.3,Carpenter*.1.4|Glitter
Sprout Slayers|x2 damage to Sprouts|Gather Amount|Looker.1.1,Riley.1.2,Lion.1.3|Magic Bean × 3
I Want My Honey And I Want It Now|+10% Honey From Tokens; x1.2 Convert Rate|Convert Rate|Honey*.1.2,Stubborn*.2.1,Diamond*.2.2,Gummy*.3.2|Enzymes × 3
Fighter Jet|+10% White Pollen; +10% White Field Capacity; +10% Unique Instant Conversion; Triangulates lob Buzz Bomb+|Movespeed|Vector*.1.4,Commander*.2.1,Carpenter*.2.2,Precise*.2.3,Vector*.3.4|White Balloon
Trampoline|+10% White Pollen; Lobs bounce off of Triangulates||Vector.1.1,Demo.1.2,Vector.1.3|Coconut × 10
True Blue|+10% Blue Pollen; +10% Blue Bomb Pollen; +10% Blue Field Capacity||Diamond.1.2,Frosty.1.3,Cool.2.1,Bucko.2.2,Ninja.3.2,Bubble.3.3|Blue Extract × 3
Bubblegum Grenades|+5% Honey Per Goo; Bubbles popped over Goo are empowered. They consume the Goo to collect more pollen, lob a Buzz Bomb+, and deal damage to nearby enemies.||Bubble.1.2,Stubborn*.2.1,Gummy.2.2,Demo.3.2|Glue
Degunkulation|+10% White Pollen; Triangulates consume Goo to gain between x1.1-x2 Pollen|Ability Rate|Vector*.1.2,Vector*.1.3,Honey*.2.1|Glue × 2
On The Mark|Hitting a Mark with a Petal Shuriken, Gummyball, or Tidal Wave lobs Buzz Bomb||Carpenter*.1.1,Carpenter*.2.1,Fuzzy*.3.2|Glue × 3
The Accelerators|Color Boosts grant an additional 10% Pollen of their color per stack; x0.5 Color Boost Duration||Rad*.1.2,Hasty*.2.1,Cool*.3.2|Purple Potion
Fleeting Tune|Melody grants an additional +50% Critical Power; x0.5 Melody Duration||Hasty.1.2,Exhausted.1.3,Music.2.1|Oil × 2
The Overclockers|x2 Duped Ability Pollen; +50% Unique Instant Duped Ability Conversion; x0.5 Duped Ability Token Duration||Hasty*.1.1,Digital*.1.2,Ninja*.1.3|Robo Pass
Aphid Hunters|+5% Bee Attack; x2 Damage to Aphids; Aphids drop a Stinger||Looker.1.1,Lion.1.2,Commander.2.1|Stinger × 5
White Out|+10% Unique Instant Triangulate Conversion; +20% Unique Instant Bomb Conversion; Catching a lobbed Bomb has a 10% chance to lob White Boost|Instant Conversion|Vector.1.2,Fuzzy.2.1,Bomber.3.1|Glue × 2
Out Of Reach|+25% Lob Ability Pollen; Token Link no longer collect's Tokens; Token Link lobs Buzz Bomb+ twice||Shocked*.1.1,Exhausted*.1.2,Rage*.2.2|Atomic Treat
Fertile Fields|+1 Max Field Boost Stacks|Gather Amount|Basic.1.1,Bear.2.1,Festive.3.2,Fuzzy.4.2|Glitter
Double Time|All Ability Tokens have a 10% chance to lob copies of themselves; x0.5 Ability Token Lifespan||Stubborn*.1.2,Looker*.2.1,Digital*.2.2|Jelly Beans × 5
Reaction Time|x1.25 Capacity; x0.5 Ability Token Lifespan||Looker*.1.2,Stubborn*.2.1,Bucko*.2.2,Hasty*.3.2|Whirligig × 10
Shuriken Shards|Popping a Bubble with a Petal Shuriken or Tidal Wave lobs a Blue Bomb||Ninja*.1.1,Bubble*.2.1,Ninja*.3.2|Blue Extract × 3
The Main Event|x1.05 Event Bee Pollen; x1.05 Pollen; x1.05 Capacity; x1.05 Convert Rate||Gummy.1.2,Tabby.1.3,Bear.2.1,Photon.2.3,Festive.3.2,Puppy.3.3|Super Smoothie
Bleached Boosters|x1.05 White Pollen; x1.05 Bomb Pollen; x1.05 Coconut Field Pollen||Lion*.1.2,Bomber*.1.3,Fuzzy*.2.1,Baby*.2.2,Carpenter*.3.2|Tropical Drink
Culling Polygons|+20% Triangulate Pollen; Every Flame or Bubble caught in a Triangulate is consumed to lob a Buzz Bomb+|Energy|Spicy.1.1,Vector.2.1,Bubble.3.1|Micro-Converter × 5`;

const RAR={Common:"rgb(174,121,47)",Rare:"rgb(220,221,228)",Epic:"rgb(245,208,16)",Legendary:"rgb(75,246,224)",Mythic:"rgb(189,164,255)",Event:"rgb(158,234,106)"};
const RG={Common:"Basic",Rare:"Bomber Brave Bumble Cool Hasty Looker Rad Rascal Stubborn",Epic:"Bubble Bucko Commander Demo Exhausted Fire Frosty Honey Rage Riley Shocked",Legendary:"Baby Carpenter Demon Diamond Lion Music Ninja Shy",Mythic:"Buoyant Fuzzy Precise Spicy Tadpole Vector",Event:"Bear Cobalt Crimson Digital Festive Gummy Photon Puppy Tabby Vicious Windy"};
const RED="Rad Rascal Riley Fire Rage Demon Shy Precise Spicy Crimson".split(" "),BLUE="Bucko Bumble Cool Frosty Bubble Ninja Tadpole Buoyant Diamond Vicious Cobalt".split(" ");
/* Hive bonus each gifted bee type gives. Duplicates of a type do not stack. */
const BONUS={Basic:"x1.2 Pollen",Bomber:"x1.1 Bomb Pollen",Brave:"+1 Bee Attack",Bumble:"x1.1 Capacity",Cool:"x1.1 Blue Pollen",Hasty:"+15% Player Movespeed",Looker:"+25% Critical Power",Rad:"x1.1 Red Pollen",Rascal:"x1.25 Red Bomb Pollen",Stubborn:"+15% Ability Token Lifespan",
Bubble:"x1.25 Bubble Pollen",Bucko:"+20% Blue Field Capacity",Commander:"+3% Critical Chance",Demo:"x1.25 Buzz Bomb Pollen",Exhausted:"+20% White Field Capacity",Fire:"x1.25 Flame Pollen",Frosty:"x1.25 Blue Bomb Pollen",Honey:"+5% Honey Per Pollen",Rage:"+10% Bee Attack",Riley:"+20% Red Field Capacity",Shocked:"x1.1 White Pollen",
Baby:"+25% Loot Luck",Carpenter:"x1.25 Tool Pollen",Demon:"+20% Instant Bomb Conversion",Diamond:"x1.2 Convert Rate",Lion:"+5% Gifted Bee Pollen",Music:"+25% Bee Gather Pollen",Ninja:"+5% Bee Movespeed",Shy:"+5% Bee Ability Pollen",
Buoyant:"x1.2 Capacity",Fuzzy:"x1.1 Bomb Power",Precise:"+3% Super-Crit Chance",Spicy:"+25% Flame Duration",Tadpole:"+25% Bubble Duration",Vector:"+15% Mark Duration",
Bear:"+10% Pollen",Cobalt:"+15% Instant Blue Conversion",Crimson:"+15% Instant Red Conversion",Digital:"+1% Ability Duplication Chance",Festive:"x1.25 Convert Rate At Hive",Gummy:"+5% Honey Per Pollen",Photon:"+5% Instant Conversion",Puppy:"+20% Bond From Treats",Tabby:"+50% Critical Power",Vicious:"-15% Monster Respawn Time",Windy:"+15% Instant White Conversion; x2 Boosts From Clouds"};
/* name|limit per hive|who can wear it (bees, rarities, Red or Blue; blank = any)|extra need */
const EQUIP={};`Bandage|3
Elf Cap|2
Thimble|3
Beesmas Top|3|Common Rare
Bottle Cap|3|Common Rare
Sweatband|3
Warm Scarf|3|Basic Rad Exhausted Frosty Shy
Electric Candle|3|Red
Poinsettia|2||Boost ability
Single Mitten|3|Rare Epic Legendary
Thumbtack|2|Red
Paperclip|2|Rare Epic
Peppermint Antennas|3
Smiley Sticker|2||gifted
Snowglobe|2|Basic Bumble Cool Bucko Frosty Windy
Toy Drum|2|Brave Demo Bucko Riley
Bubble Light|3||Energy mutation
Camo Bandana|3||Bomb ability
Paper Angel|2|Bomber Rascal Shy Photon
Reindeer Antlers|1|Puppy
Whistle|1|Brave Commander Rascal Demo Cool Rage
Bead Lizard|1|Common Rare
Kazoo|1|Brave Bumble Bubble Riley Shocked Buoyant
Pinecone|2|Bumble Stubborn Bucko Frosty Carpenter Bear
Toy Horn|2|Brave Rage Lion Cobalt Crimson
Bang Snap|1|Common Rare Epic
Beesmas Tree Hat|3||mutation
Festive Wreath|1|Festive
Icicles|2|Blue|Blue Bomb ability
Pink Shades|1|Basic Rad Bomber Demo Honey Shy|gifted
Beret|2|Blue
Camphor Lip Balm|1|Cool Stubborn Commander Bubble Crimson
Charm Bracelet|1|Legendary
Pink Eraser|1||Convert Rate mutation
Snow Tiara|1|Cool Stubborn Shocked Frosty Diamond Windy|gifted
Demon Talisman|1|Demon|mutation
Lump Of Coal|3
Rose Headband|1|Basic Rascal Riley Diamond Windy Vicious
Candy Ring|1|Stubborn Bumble Honey Diamond Festive Gummy
Lei|1|Basic Looker Stubborn Hasty Exhausted
Autumn Sunhat|1|Hasty Bumble Looker Exhausted Diamond Puppy`.split("\n").forEach(l=>{const[n,max,who="",need=""]=l.split("|");EQUIP[n]={max:+max,who:who?who.split(" "):null,need}});
const RARITY={};
/* The site keeps its own copy of every picture, in img/ (where each came from: tools/sources.json).
   A file is named after its bee, beequip or ability. */
const slug=s=>s.toLowerCase().replace(/\+/g,"-plus").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
/* beequip pictures; initials stand in if one doesn't load */
const EQPIC=["Bandage","Bang Snap","Bead Lizard","Beesmas Top","Beesmas Tree Hat","Beret","Bottle Cap","Bubble Light","Camo Bandana","Camphor Lip Balm","Candy Ring","Charm Bracelet","Demon Talisman","Electric Candle","Elf Cap","Festive Wreath","Icicles","Kazoo","Lei","Lump Of Coal","Paper Angel","Paperclip","Peppermint Antennas","Pinecone","Pink Eraser","Pink Shades","Poinsettia","Reindeer Antlers","Rose Headband","Single Mitten","Smiley Sticker","Snow Tiara","Snowglobe","Sweatband","Thimble","Thumbtack","Toy Drum","Toy Horn","Warm Scarf","Whistle","Autumn Sunhat"],
 eqUrl=q=>EQPIC.includes(q)?`img/equip/${slug(q)}.webp`:"",eqOk={};
const initials=q=>q.includes(" ")?q.split(" ").map(w=>w[0]).join("").slice(0,2):q.slice(0,2);for(const r in RG)RG[r].split(" ").forEach(b=>RARITY[b]=r);
const URLS={};ICONS.split(",").forEach(n=>{URLS[n]=`img/bee/${slug(n)}.webp`});
/* key tells combos apart: two share the name Quick Converters, so the second one's key ends in 2 */
const KEYS=new Set(),LIST=COMBOS.split("\n").map(l=>{const[name,fx,mut,s,gives]=l.split("|"),key=KEYS.has(name)?name+" 2":name;KEYS.add(key);return{name,key,fx,mut,gives,slots:s.split(",").map(t=>{const[b,c,r]=t.split(".");return{bee:b.replace("*",""),g:b.endsWith("*"),c:+c,u:2*+r+(c%2==0?1:0)}})}});
/* Abilities each bee produces, from bss-tools.com's hive builder. The four in GIFTED_ONLY need a gifted bee. */
const ABIL={Bomber:"Buzz Bomb",Bumble:"Blue Bomb",Cool:"Blue Boost",Hasty:"Haste",Looker:"Focus",Rad:"Red Boost",Rascal:"Red Bomb",Stubborn:"Pollen Mark",Bubble:"Blue Bomb",Bucko:"Blue Boost",Commander:"Focus|Buzz Bomb",Demo:"Buzz Bomb+",Fire:"Red Bomb+",Frosty:"Blue Boost|Blue Bomb+",Honey:"Honey Gift|Honey Mark",Rage:"Rage|Token Link",Riley:"Red Boost",Shocked:"Haste|Token Link",Baby:"Baby Love",Carpenter:"Honey Mark+|Pollen Mark",Demon:"Red Bomb|Red Bomb+",Diamond:"Blue Boost|Honey Gift+",Lion:"Buzz Bomb+",Music:"Melody|Focus|Token Link",Ninja:"Haste|Blue Bomb+",Shy:"Red Boost|Red Bomb",Buoyant:"Blue Bomb|Inflate Balloons|Surprise Party",Fuzzy:"Fuzz Bombs|Buzz Bomb+|Pollen Haze",Precise:"Target Practice",Spicy:"Inferno|Rage|Flame Fuel",Tadpole:"Blue Boost|Summon Frog|Baby Love",Vector:"Pollen Mark+|Triangulate|Mark Surge",Bear:"Bear Morph",Cobalt:"Blue Pulse|Blue Bomb Sync",Crimson:"Red Pulse|Red Bomb Sync",Digital:"Glitch|Mind Hack|Map Corruption",Festive:"Festive Gift|Honey Mark|Red Bomb+",Gummy:"Gumdrop Barrage|Glob",Photon:"Beamstorm|Haste",Puppy:"Fetch|Puppy Love",Tabby:"Scratch|Tabby Love",Vicious:"Impale|Blue Bomb+",Windy:"White Boost|Rain Cloud|Tornado"};
/* Token picture for each ability, from the Bee Swarm Simulator Wiki. Plus marks and Reindeer Fetch borrow the nearest token. */
const ABPIC=["Baby Love","Beamstorm","Bear Morph","Blue Bomb","Blue Bomb+","Buzz Bomb","Buzz Bomb+","Red Bomb","Red Bomb+","Blue Bomb Sync","Red Bomb Sync","Blue Boost","Red Boost","White Boost","Blue Pulse","Red Pulse","Festive Gift","Festive Mark","Fetch","Flame Fuel","Focus","Fuzz Bombs","Glitch","Glob","Gumdrop Barrage","Haste","Honey Gift","Honey Gift+","Honey Mark","Pollen Mark","Impale","Inferno","Inflate Balloons","Map Corruption","Mark Surge","Melody","Mind Hack","Pollen Haze","Puppy Love","Rage","Rain Cloud","Scratch","Snowglobe Shake","Summon Frog","Surprise Party","Tabby Love","Target Practice","Token Link","Tornado","Triangulate","Honey Mark+","Pollen Mark+","Reindeer Fetch","Bomb (Buzz / Red / Blue Bomb)","Bomb+ (Buzz / Red / Blue Bomb+)","Boost (Red / Blue Boost)"],
 abUrl=a=>ABPIC.includes(a)?`img/ability/${slug(a)}.webp`:"";
const GIFTED_ONLY=["Surprise Party","Pollen Haze","Flame Fuel","Mark Surge"];
/* What each beequip can roll, from beeswarmsimulatorcalculator.net: [B bee / H hive / A ability, name, range]; "wax" only comes from waxing. */
const ROLLS={"Bandage":[["B","Gather Amount","+3 to +6"],["B","Energy","+5% to +10%"],["B","Bee Attack","+1% to +3%"],["H","Bee Attack","wax"]],"Elf Cap":[["B","Convert Amount","+25 to +50"],["B","Convert Rate At Hive","+10% to +20%"],["H","Convert Rate At Hive","+1% to +3%"],["H","Honey At Hive","wax"]],"Thimble":[["B","Convert Amount","+20 to +40"],["B","Convert Amount","+1% to +5%"],["H","Convert Rate","+1%"]],"Beesmas Top":[["B","Critical Chance","+5% to +10%"],["B","Ability Rate","+5% to +10%"],["B","Energy","-25% to -15%"],["B","Bee Attack","+1"],["H","Critical Power","+2% to +5%"]],"Bottle Cap":[["B","Convert Amount","+10 to +20"],["B","Critical Chance","+1% to +2%"],["B","Critical Power","+5% to +10%"],["H","Critical Power","wax"],["A","Buzz Bomb","wax"]],"Sweatband":[["B","Energy","+15% to +20%"],["B","Red Gather Amount","+15% to +20%"],["B","White Gather Amount","+15% to +20%"],["B","Blue Gather Amount","+15% to +20%"],["H","Red Pollen","+1%"],["H","White Pollen","+1%"],["H","Blue Pollen","+1%"],["H","Max Bee Energy","wax"],["H","Pollen","wax"]],"Warm Scarf":[["B","Convert Amount","+25% to +35%"],["B","Energy","+25% to +35%"],["H","Red Field Capacity","+1% to +3%"],["H","White Field Capacity","+1% to +3%"],["H","Capacity","wax"]],"Electric Candle":[["B","Red Gather Amount","+5% to +10%"],["B","Flame Pollen","+5% to +10%"],["B","Gathering Flames Chance","+1% to +5%"],["B","Energy","+5% to +10%"],["H","Flame Pollen","+1%"]],"Poinsettia":[["B","Red Gather Amount","+10% to +20%"],["B","Gather Pollination Chance","+10% to +20%"],["H","Bee Gather Pollen","+1%"],["H","Red Pollen","wax"]],"Single Mitten":[["B","Gather Amount","+5 to +10"],["B","Bomb Pollen","+10% to +15%"],["H","Capacity","+7,500 to +10,000"],["H","Red Pollen","wax"]],"Thumbtack":[["B","Gather Amount","+1 to +3"],["B","Critical Power","+5% to +10%"],["B","Bee Attack","+2% to +5%"],["B","Bee Attack","+1"],["H","Red Bee Attack","+1% to +3%"],["H","Bee Attack","wax"]],"Paperclip":[["B","Ability Rate","+1% to +3%"],["B","Ability Pollen","+5% to +15%"],["H","Ability Token Lifespan","+1% to +3%"],["B","Convert Rate At Hive","wax"],["H","Bee Ability Pollen","wax"],["A","Token Link","wax"]],"Peppermint Antennas":[["B","Convert Amount","+2% to +4%"],["B","Gather Amount","+2% to +4%"],["B","Movespeed","+1%"],["B","Ability Pollen","+1%"],["B","Ability Rate","+1%"],["H","Bee Ability Rate","wax"]],"Smiley Sticker":[["B","Energy","+15% to +25%"],["B","Bomb Pollen","+10% to +20%"],["B","Mark Duration","+5% to +10%"],["H","Mark Duration","+1%"],["H","Max Bee Energy","wax"],["A","Blue Bomb","wax"],["A","Honey Mark","wax"]],"Snowglobe":[["B","Bomb Pollen","+30% to +50%"],["A","Snowglobe Shake",""],["B","Ability Rate","wax"],["H","Bomb Pollen","wax"]],"Toy Drum":[["B","Gather Amount","+10 to +20"],["B","Bee Attack","+1% to +5%"],["B","Energy","-20% to -10%"],["B","Critical Chance","+1%"],["A","Haste",""],["H","Bee Ability Pollen","wax"]],"Bubble Light":[["B","Convert Amount","+30 to +50"],["B","Movespeed","+3 to +5"],["B","Bubble Pollen","+15% to +30%"],["B","Mark Duration","+5% to +15%"],["H","Bubble Pollen","+1%"],["H","Bee Movespeed","wax"]],"Camo Bandana":[["B","Gather Amount","+10% to +15%"],["B","Buzz Bomb Pollen","+15% to +25%"],["B","Bee Attack","+1"],["H","Buzz Bomb Pollen","+2% to +5%"],["H","Pumpkin Patch Capacity","+4% to +8%"],["H","Coconut Field Capacity","+4% to +8%"],["B","Critical Power","wax"],["B","Super-Crit Power","wax"],["H","Super-Crit Power","wax"]],"Paper Angel":[["B","White Gather Amount","+10% to +20%"],["B","Ability Pollen","+1% to +3%"],["A","Token Link",""],["H","Ability Token Lifespan","wax"],["H","Bee Ability Pollen","wax"]],"Reindeer Antlers":[["B","Convert Amount","+10% to +15%"],["B","Ability Pollen","+10% to +15%"],["A","Focus",""],["A","Reindeer Fetch",""],["H","Capacity","wax"],["H","Bond From Treats","wax"],["A","Baby Love","wax"]],"Whistle":[["B","Movespeed","+5% to +10%"],["B","Critical Power","+15% to +25%"],["B","Energy","-55% to -45%"],["A","Haste",""],["H","Player Movespeed","wax"],["H","Bee Movespeed","wax"],["H","Super-Crit Power","wax"],["A","Melody","wax"]],"Bead Lizard":[["B","Convert Amount","+20% to +30%"],["B","Gathering Flames Chance","+8% to +12%"],["B","Gathering Bubbles Chance","+8% to +12%"],["H","Bubble Pollen","wax"],["H","Flame Pollen","wax"],["A","Token Link","wax"],["H","Bee Ability Pollen","wax"]],"Kazoo":[["B","Convert Amount","+20% to +30%"],["B","Critical Power","+20% to +30%"],["B","Energy","-55% to -45%"],["H","Critical Power","+2% to +5%"],["A","Melody",""],["H","Super-Crit Power","wax"]],"Pinecone":[["B","Convert Amount","+20% to +30%"],["B","Ability Rate","+1%"],["H","Pine Tree Forest Capacity","+8% to +15%"],["H","Pine Tree Forest Pollen","+5% to +10%"]],"Toy Horn":[["B","Convert Amount","+30 to +60"],["B","Ability Pollen","+1% to +5%"],["B","Energy","-20% to -10%"],["B","Ability Rate","+1%"],["A","Melody",""],["H","Convert Rate","wax"],["H","Bee Ability Pollen","wax"]],"Bang Snap":[["B","Bomb Pollen","+10% to +15%"],["B","Critical Chance","+1% to +3%"],["A","Bomb (Buzz / Red / Blue Bomb)",""],["H","Bomb Pollen","wax"],["A","Bomb+ (Buzz / Red / Blue Bomb+)","wax"],["H","Instant Bomb Conversion","wax"],["H","Instant Buzz Bomb Conversion","wax"],["H","Instant Blue Bomb Conversion","wax"],["H","Instant Red Bomb Conversion","wax"]],"Beesmas Tree Hat":[["B","Convert Amount","+10% to +20%"],["B","Critical Chance","+2% to +5%"],["B","Ability Pollen","+2% to +5%"],["B","Ability Rate","+1%"],["H","Capacity","+10,000 to +25,000"],["H","Convert Rate At Hive","+3% to +5%"]],"Festive Wreath":[["B","Gather Amount","+5 to +15"],["B","Convert Amount","+15 to +30"],["B","Red Bomb Pollen","+20% to +40%"],["B","Mark Duration","+2% to +8%"],["B","Ability Rate","+1%"],["H","Capacity","+10,000 to +15,000"],["A","Festive Mark",""],["H","Ticket Chance","wax"],["H","Red Convert Rate","wax"],["H","Honey At Hive","wax"]],"Icicles":[["B","Bee Attack","+3% to +5%"],["B","Blue Bomb Pollen","+20% to +30%"],["H","Cactus Field Pollen","+5% to +10%"],["H","Blue Bomb Pollen","+3% to +5%"],["H","Monster Respawn Time","wax"]],"Pink Shades":[["B","Ability Pollen","+15% to +25%"],["B","Critical Power","+25% to +50%"],["B","Critical Chance","+20% to +30%"],["B","Super-Crit Chance","+10% to +15%"],["H","Super-Crit Power","wax"],["H","Super-Crit Chance","wax"],["A","Focus","wax"]],"Beret":[["B","Convert Amount","+10 to +20"],["B","Convert Amount","+5% to +10%"],["B","Ability Pollen","+1% to +5%"],["H","Capacity","+10,000 to +20,000"],["H","Blue Field Capacity","wax"],["A","Blue Boost","wax"]],"Camphor Lip Balm":[["B","Gather Amount","+20 to +30"],["B","Critical Power","+50% to +70%"],["H","Pepper Patch Pollen","×1.03 to ×1.05"],["H","Bubble Pollen","+10% to +15%"],["H","Gold Bubble Pollen","wax"],["H","Honey From Instant Conversion","wax"]],"Charm Bracelet":[["B","Convert Amount","+15% to +20%"],["B","Critical Chance","+10% to +15%"],["B","Mark Duration","+4% to +8%"],["B","Ability Rate","+3% to +6%"],["H","Loot Luck","+1%"],["H","Honey At Hive","+1%"],["H","Honey From Tokens","+1%"],["H","Convert Rate At Hive","+1%"],["H","Mushroom Field Pollen","+1%"],["H","Blue Flower Field Pollen","+1%"],["H","Sunflower Field Pollen","+1%"],["H","Dandelion Field Pollen","+1%"],["A","Melody","wax"]],"Pink Eraser":[["B","Convert Amount","+20 to +40"],["B","Instant Conversion","+15% to +20%"],["B","Mark Duration","-90%"],["H","Instant Red Bomb Conversion","+7% to +10%"],["H","Instant Bee Gather Conversion","+3% to +5%"],["H","Honey From Instant Conversion","+0.5% to +1%"],["H","Unique Instant Conversion","wax"]],"Snow Tiara":[["B","Convert Amount","+10% to +25%"],["B","Convert Rate At Hive","+10% to +25%"],["B","Blue Gather Amount","+10% to +25%"],["B","White Gather Amount","+10% to +25%"],["B","Critical Chance","+1%"],["H","Blue Field Capacity","+2% to +5%"],["H","White Field Capacity","+2% to +5%"],["H","Honey From Tokens","+2% to +5%"]],"Demon Talisman":[["B","Bee Attack","+50% to +70%"],["B","Gather Amount","+50% to +70%"],["B","Ability Pollen","+50% to +70%"],["B","Gathering Flames Chance","+10% to +15%"],["B","Super-Crit Chance","+5% to +10%"],["B","Movespeed","-40% to -30%"],["B","Energy","-80% to -70%"],["H","Red Bomb Pollen","+7% to +13%"],["H","Flame Pollen","+7% to +13%"],["H","Instant Red Bomb Conversion","+6% to +9%"],["H","Instant Flame Conversion","+6% to +9%"],["H","Instant Demon Bee Conversion","+10%"],["H","Max Bee Energy","-25% to -20%"],["H","Player Movespeed","-5"],["H","Blue Pollen","×0.5"],["H","Super-Crit Power","wax"],["A","Inferno","wax"]],"Lump Of Coal":[["B","Energy","-80% to -70%"],["B","Movespeed","-50% to -40%"],["H","Pollen","+1%"],["H","White Pollen","+1% to +2%"],["H","Red Pollen","+1% to +2%"],["H","Blue Pollen","+1% to +2%"],["H","Bomb Pollen","+1% to +3%"],["H","Buzz Bomb Pollen","+1% to +3%"],["H","Red Bomb Pollen","+1% to +3%"],["H","Blue Bomb Pollen","+1% to +3%"],["B","Bomb Pollen","wax"]],"Rose Headband":[["B","Bee Attack","+2 to +4"],["B","Convert Amount","+40% to +60%"],["B","Gather Pollination Chance","+10% to +15%"],["B","Ability Rate","+1% to +2%"],["B","Critical Chance","+5% to +10%"],["H","Capacity","+20,000 to +30,000"],["H","Rose Field Pollen","+14% to +20%"],["H","Red Field Capacity","+6% to +10%"],["H","Instant Rose Field Conversion","wax"],["H","Bee Attack","wax"]],"Candy Ring":[["B","Energy","+60 to +80"],["B","Convert Amount","+20% to +30%"],["B","Ability Rate","+1% to +2%"],["H","Honey At Hive","+2% to +5%"],["H","Honey Per Goo","+1%"],["H","Honey From Tokens","wax"]],"Lei":[["B","Gather Amount","+10 to +20"],["B","Gather Amount","+10% to +20%"],["B","Gather Pollination Chance","+20% to +30%"],["B","Ability Rate","+1%"],["H","Sunflower Field Pollen","+3% to +5%"],["H","Blue Flower Field Pollen","+3% to +5%"],["H","Rose Field Pollen","+3% to +5%"],["H","Coconut Field Pollen","+3% to +5%"],["A","Boost (Red / Blue Boost)","wax"]],"Autumn Sunhat":[["B","Convert Amount","+60 to +80"],["B","Convert Amount","+15% to +20%"],["B","White Gather Amount","+40% to +60%"],["B","Ability Rate","+8% to +15%"],["H","Capacity","+40,000 to +60,000"],["H","Sunflower Field Pollen","+18% to +24%"],["H","Pumpkin Patch Pollen","+18% to +24%"],["H","White Field Capacity","+6% to +10%"],["H","White Pollen","wax"]]};
const MUT={"Attack":["#e83a36","At"],"Gather Amount":["#ceff80","GA"],"Convert Rate":["#feca41","CR"],"Ability Rate":["#b8a5ed","AR"],"Critical Chance":["#47cf72","CC"],"Instant Conversion":["#f3fe1e","IC"],"Movespeed":["#4fb8f0","MS"],"Energy":["#ac8c58","En"]};
const cell=n=>{const c=(n-1)%5+1,r=Math.floor((n-1)/5)+1;return[c,2*r+(c%2==0?1:0)]};
const at={};for(let n=1;n<=50;n++)at[cell(n)]=n;
const $=i=>document.getElementById(i);
/* How many of the 50 slots the player has bought (25 to start, one at a time up to 50). Slots past that are faded. */
let owned=50;try{owned=Math.min(50,Math.max(25,+localStorage.getItem("owned")||50))}catch(e){}
let hive=Array(50).fill(null),tab="bees",gift=true,held=null,sel=null,hover=null,armed=null,hi=null,past=[],future=[],ACT=[],OWN={},drag=null,picking=false;
const R=46,H=R*Math.sqrt(3),pos=n=>{const c=(n-1)%5,r=Math.floor((n-1)/5);return[60+c*R*1.5,820-r*H-(c%2?H/2:0)]};
const ok={},bad={};
/* a picture that doesn't arrive is asked for again: after 1, 4 and 15 seconds, and whenever the connection or the tab comes back */
const waiting=new Map();
function fetchPic(url,done,failed){let tries=0;const go=()=>{waiting.delete(url);const i=new Image();i.referrerPolicy="no-referrer";i.onload=()=>{done();later()};
 i.onerror=()=>{waiting.set(url,go);if(failed)failed();later();const wait=[1000,4000,15000][tries++];if(wait)setTimeout(()=>{if(waiting.get(url)===go)go()},wait)};i.src=url};go()}
const retryPics=()=>waiting.forEach(go=>go());
addEventListener("online",retryPics);document.addEventListener("visibilitychange",()=>{if(!document.hidden)retryPics()});
Object.keys(URLS).forEach(b=>fetchPic(URLS[b],()=>{ok[b]=1;delete bad[b]},()=>{bad[b]=1}));
Object.keys(EQUIP).forEach(q=>{if(eqUrl(q))fetchPic(eqUrl(q),()=>{eqOk[q]=1})});
/* pictures arrive one by one: redraw when they pause, and at most about twice a second while they keep coming */
let t0,t1=0;function later(){clearTimeout(t0);t0=setTimeout(()=>{t1=Date.now();$("noicons").hidden=!Object.keys(bad).length;panels();all();if($("optim").open){if(found)report(found);else goalList()}},Math.max(150,t1+500-Date.now()))}
const hexPts=(x,y,R)=>[0,1,2,3,4,5].map(i=>(x+R*Math.cos(i*Math.PI/3)).toFixed(1)+","+(y+R*Math.sin(i*Math.PI/3)).toFixed(1)).join(" ");
/* Face colour of each icon. Looker and Carpenter keep their own colours; Festive has a red face though it is not counted as a red bee. */
const tint=b=>b==="Looker"||b==="Carpenter"?"":RED.includes(b)||b==="Festive"?"red":BLUE.includes(b)?"blue":"dark";
const COL=["#ffffff","#f3492d","#3b8ed1","#6eff60","#ffdd33","#ff9632","#bda4ff","#ff82c8","#4bf6e0"],col=i=>COL[i%9],hue=i=>col(i)==="#ffffff"?"#8a96a3":col(i);/* a card tint: white would not show */
const pts=(x,y,o,i)=>Array.from({length:10},(_,k)=>{const r=k%2?i:o,a=Math.PI/5*k-Math.PI/2;return(x+r*Math.cos(a)).toFixed(2)+","+(y+r*Math.sin(a)).toFixed(2)}).join(" ");
/* hive skins and hive stickers; pictures are img/skin/ and img/sticker/ */
const SKINS=["Basic Red Hive Skin","Basic Blue Hive Skin","Basic Pink Hive Skin","Basic Green Hive Skin","Basic White Hive Skin","Basic Black Hive Skin","Wavy Yellow Hive Skin","Wavy Cyan Hive Skin","Wavy Purple Hive Skin","Wavy Festive Hive Skin","Wavy Doodle Hive Skin","Icy Crowned Hive Skin"];
const STK_GROUPS={"Bees":["Flying Rad Bee","Flying Ninja Bee","Flying Brave Bee","Flying Photon Bee","Drooping Stubborn Bee","Wobbly Looker Bee","Blob Bumble Bee","Round Rascal Bee","Round Basic Bee","Diamond Diamond Bee","4-Pronged Vector Bee","Tabby From Behind","Flying Festive Bee"],"Bears":["Chef Hat Polar Bear","Honey Bee Bear","Bomber Bee Bear","Uplooking Bear","Sitting Green Shirt Bear","Shy Brown Bear","Sitting Mother Bear","Squashed Head Bear","Stretched Head Bear","Panicked Science Bear","Dapper From Above","Sideways Spirit Bear","Glowering Gummy Bear","Stranded Sun Bear","Flying Bee Bear"],"Mobs":["Menacing Mantis","Little Scorpion","Left Facing Ant","Walking Stick Nymph","Forward Facing Spider","Forward Facing Aphid","Right Facing Stump Snail","Standing Bean Bug","Small Blue Chick"],"Critters":["Tadpole","Happy Fish","Coiled Snake","Standing Caterpillar","Round Green Critter","Flying Magenta Critter","Blue Triangle Critter","Purple Pointed Critter","Orange Leg Critter","Critter In A Stocking","Festive Pufferfish"],"Star signs":["Capricorn Star Sign","Aquarius Star Sign","Pisces Star Sign","Aries Star Sign","Taurus Star Sign","Gemini Star Sign","Cancer Star Sign","Leo Star Sign","Virgo Star Sign","Libra Star Sign","Scorpio Star Sign","Sagittarius Star Sign"],"Field stamps":["Sunflower Field Stamp","Dandelion Field Stamp","Mushroom Field Stamp","Blue Flower Field Stamp","Clover Field Stamp","Strawberry Field Stamp","Spider Field Stamp","Bamboo Field Stamp","Pineapple Patch Stamp","Stump Field Stamp","Cactus Field Stamp","Pumpkin Patch Stamp","Pine Tree Forest Stamp","Rose Field Stamp","Hub Field Stamp","Mountain Top Field Stamp","Pepper Patch Stamp","Coconut Field Stamp","Ant Field Stamp"],"Tools":["Scooper","Rake","Clippers","Magnet","Vacuum","Super-Scooper","Pulsar","Electro-Magnet","Scissors","Honey Dipper","Bubble Wand","Scythe","Golden Rake","Spark Staff","Porcelain Dipper","Petal Wand","Tide Popper","Dark Scythe","Gummyballer"],"Leaves":["Blowing Leaf","Cordate Leaf","Cunate Leaf","Elliptic Leaf","Hastate Leaf","Lanceolate Leaf","Lyrate Leaf","Oblique Leaf","Rhomboid Leaf","Reniform Leaf","Spatulate Leaf"],"Mushrooms":["Spore Covered Puffshroom","White Button Mushroom","Fly Agaric Mushroom","Porcini Mushroom","Oiler Mushroom","Morel Mushroom","Chanterelle Mushroom","Shiitake Mushroom","Black Truffle Mushroom","Prismatic Mushroom"],"Nectar":["Satisfying Nectar Icon","Refreshing Nectar Icon","Motivating Nectar Icon","Invigorating Nectar Icon","Comforting Nectar Icon"],"Paintings":["Pearl Girl","Abstract Color Painting","Prism Painting","Banana Painting"],"Decorations":["Ionic Column Top","Ionic Column Middle","Ionic Column Base","Orange Step Array","Orange Green Tri Deco","Orange Swirled Marble","Blue And Green Marble","Yellow Swirled Marble","Diamond Cluster","Diamond Trim","Cyan Decorative Border","Left Gold Swirl Fleuron","Right Gold Swirl Fleuron","Left Shining Diamond Fleuron","Right Shining Diamond Fleuron","Left Mythic Gem Fleuron","Right Mythic Gem Fleuron","Purple Fleuron"],"Beesmas":["Green Beesmas Light","Blue Beesmas Light","Red Beesmas Light","Yellow Beesmas Light","Party Robo Bear","Festive Pea","BBM From Below"],"Roblox games":["Grey Diamond Logo","Orphan Dog","Pizza Delivery Man","Interrobang Block","Theatrical Intruder","Desperate Booth","Built Ship","Grey Shape Companion","Evil Pig","Waving Townsperson","Cop And Robber"],"Misc":["Shocked Hive Slot","Bear Bee Offer","Tabby Scratch","Fuzz Bomb","Precise Eye","Green Plus Sign","Green Check Mark","Red X","Alert Icon","Yellow Right Arrow","Yellow Left Arrow","Simple Sun","Pink Cupcake","Rubber Duck","Baseball Swing","Yellow Coffee Mug","Launching Rocket","Thumbs Up Hand","Peace Sign Hand","Traffic Light","Window","Simple Skyscraper","Simple Mountain","Pale Heart","Colorful Buttons","Giraffe","Silly Tongue","White Flag","Pyramid","Tiny House","TNT","Wishbone","Yellow Umbrella","Red Palm Hand","Yellow Sticky Hand","Yellow Walking Wiggly Person","Green SELL","Yellow Hi","AFK","Auryn","Pink Chair","Doodle S","Triple Exclamation","Eighth Note","Eviction","Fork And Knife","Shining Halo","Rhubarb","Sprout","Palm Tree","Jack-O-Lantern","Lightning","Simple Cloud","Grey Raining Cloud","Tornado","Small Flame","Dark Flame","Small Shield","Robot Head","Cyan Hilted Sword","Cool Backpack","Standing Beekeeper","Red Wailing Cry","Hourglass","Atom Symbol","Barcode","Wall Crack","Green Circle","Blue Square","Black Diamond","Waxing Crescent Moon","Glowing Smile","Saturn","Black Star","Cyan Star","Shining Star","Tough Potato","Young Elf","Shrugging Heart","Classic Killroy","Killroy With Hair","Taunting Doodle Person","Prehistoric Hand","Prehistoric Boar","Red Doodle Person","Moai","Nessie","Royal Symbol","Royal Bear","Mythic M","Small Tickseed","Small White Daisy","Small Pink Tulip","Small Dandelion","Purple 4-Point Flower"],"Secret":["Play Button","Gamer Chat Icon"]};
const STICKERS=Object.values(STK_GROUPS).flat();
