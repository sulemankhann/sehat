/* Exercises, foods, recipes. No personal data in here. */
// id | name | body part | equipment | muscles | reps | how to do it.  Photos: img/ex/<id>-0.jpg (start) and -1.jpg (end)
const EX=`squat|Barbell squat|Legs|Barbell|Thighs, glutes|6-10|Brace your belly. Knees follow the toes. Heels stay down.
goblet|Goblet squat|Legs|Dumbbell|Thighs, glutes|8-12|Hold one weight at your chest. Sit down between the knees.
dbsquat|Dumbbell squat|Legs|Dumbbell|Thighs, glutes|8-12|Dumbbells at your sides, chest tall. Sit back and down.
bwsquat|Bodyweight squat|Legs|No equipment|Thighs, glutes|12-20|Slow down, fast up. Heels stay on the floor.
frontsquat|Front squat|Legs|Barbell|Front of the thighs|6-10|Elbows high, chest up. Lighter than a normal squat.
hack|Hack squat machine|Legs|Machine|Front of the thighs|8-12|Back flat on the pad. Feet in the middle of the plate.
legpress|Leg press|Legs|Machine|Thighs, glutes|6-10|Lower back stays on the pad. Don’t lock the knees hard.
legext|Leg extension|Legs|Machine|Front of the thighs|10-15|Straighten the knees fully, then lower slowly.
splitsquat|Split squat|Legs|Dumbbell|Thighs, glutes|8-12|Long step, go straight down. Count each leg.
lunge|Dumbbell lunge|Legs|Dumbbell|Thighs, glutes|8-12|Long step, chest tall. Front knee stays over the foot.
stepup|Step-up on a bench|Legs|Dumbbell|Thighs, glutes|8-12|Push through the top foot. Don’t jump off the lower one.
rdl|Romanian deadlift|Legs|Barbell|Back of the thighs, glutes|8-12|Hips back, like closing a door with your bum. Back flat, bar close.
dbrdl|Dumbbell Romanian deadlift|Legs|Dumbbell|Back of the thighs, glutes|8-12|Hips back, back flat. Dumbbells slide down the legs.
deadlift|Deadlift|Legs|Barbell|Whole back of the body|5-8|Bar over the middle of the foot. Push the floor away.
legcurl|Lying leg curl|Legs|Machine|Back of the thighs|8-12|Hips stay on the pad. Go back slowly.
seatlegcurl|Seated leg curl|Legs|Machine|Back of the thighs|8-12|Pad tight on the thighs. Slow on the way back.
hipthrust|Hip thrust|Legs|Barbell|Glutes|8-12|Chin down. Squeeze and pause at the top.
bridge|Glute bridge|Legs|No equipment|Glutes|12-20|Push through the heels. Squeeze at the top.
kickback|Glute kickback|Legs|No equipment|Glutes|12-20|Lift from the hip. Lower back stays still.
calf|Standing calf raise|Legs|Machine|Calves|12-20|All the way up, pause, slowly down.
seatcalf|Seated calf raise|Legs|Machine|Calves|12-20|Deep stretch at the bottom, pause at the top.
dbcalf|Dumbbell calf raise|Legs|Dumbbell|Calves|12-20|All the way up, pause, slowly down.
bench|Bench press|Chest|Barbell|Chest, front shoulders, triceps|6-10|Shoulder blades squeezed. Bar to the lower chest.
dbbench|Dumbbell bench press|Chest|Dumbbell|Chest, front shoulders, triceps|8-12|Lower to the side of the chest, press up and slightly in.
incline|Incline dumbbell press|Chest|Dumbbell|Upper chest, front shoulders|6-10|Bench at about 30°. Go down slowly.
bbincline|Incline barbell press|Chest|Barbell|Upper chest, front shoulders|6-10|Bench at about 30°. Bar to the upper chest.
decline|Decline dumbbell press|Chest|Dumbbell|Lower chest|8-12|Hook the feet in. Press up over the chest.
chestpress|Chest press machine|Chest|Machine|Chest, front shoulders, triceps|8-12|Handles at chest height. Shoulders stay down.
smithbench|Smith machine bench press|Chest|Machine|Chest, triceps|8-12|Bar to the lower chest. Turn it to lock.
fly|Chest fly machine|Chest|Machine|Chest|10-15|Hug a big tree. Elbows stay a little bent.
dbfly|Dumbbell fly|Chest|Dumbbell|Chest|10-15|Light weight. Open wide, elbows a little bent.
crossover|Cable crossover|Chest|Cable|Chest|10-15|Bring the hands together in front. Slowly back.
pullover|Dumbbell pullover|Chest|Dumbbell|Chest, lats|10-12|Arms nearly straight. Feel the stretch, don’t force it.
pushup|Push-up|Chest|No equipment|Chest, triceps, core|8-20|Body in one straight line.
incpushup|Push-up, hands raised|Chest|No equipment|Chest, triceps|8-20|The easier push-up. Hands on a bench or table.
dips|Chest dips|Chest|No equipment|Lower chest, triceps|6-12|Lean a little forward. Stop when the shoulders feel tight.
pulldown|Lat pulldown|Back|Cable|Upper back (lats), biceps|8-12|Pull the elbows down to the ribs. Don’t swing.
closepulldown|Close-grip pulldown|Back|Cable|Lats, biceps|8-12|Chest up. Pull to the upper chest.
straightpull|Straight-arm pulldown|Back|Cable|Lats|10-15|Arms nearly straight. Push the bar down to the thighs.
pullup|Pull-up (or assisted)|Back|No equipment|Lats, biceps|5-10|Start from a full hang. Chest to the bar.
chinup|Chin-up|Back|No equipment|Lats, biceps|5-10|Palms face you. Easier than a pull-up.
row|Seated cable row|Back|Cable|Middle back, lats|8-12|Chest up. Pull to the belly button.
dbrow|One-arm dumbbell row|Back|Dumbbell|Middle back, lats|8-12|Back flat. Pull the elbow up to the hip.
twodbrow|Two-dumbbell row|Back|Dumbbell|Middle back, lats|8-12|Lean forward, back flat. Pull both elbows back.
bbrow|Barbell row|Back|Barbell|Middle back, lats|6-10|Back flat, pull to the belly button.
tbar|T-bar row|Back|Barbell|Middle back, lats|8-12|Chest up, knees soft. Pull to the belly.
machrow|Row machine|Back|Machine|Middle back, lats|8-12|Chest on the pad. Squeeze the shoulder blades.
facepull|Face pull|Back|Cable|Back of the shoulders|12-20|Pull to the forehead, elbows high. Light weight.
backext|Back extension|Back|Machine|Lower back, glutes|10-15|Come up to a straight line, not further.
shrug|Dumbbell shrug|Back|Dumbbell|Top of the shoulders (traps)|10-15|Straight up to the ears, pause, down.
ohp|Dumbbell shoulder press|Shoulders|Dumbbell|Shoulders, triceps|8-12|Don’t lean back. Press up and slightly in.
bbohp|Barbell shoulder press|Shoulders|Barbell|Shoulders, triceps|6-10|Squeeze the glutes. Head through the window at the top.
machohp|Shoulder press machine|Shoulders|Machine|Shoulders, triceps|8-12|Seat so that handles start at shoulder height.
arnold|Arnold press|Shoulders|Dumbbell|Shoulders|8-12|Start with palms facing you, turn them out as you press.
lateral|Lateral raise|Shoulders|Dumbbell|Side of the shoulders|12-20|Lead with the elbows, up to shoulder height. Light weight.
cablelat|Cable lateral raise|Shoulders|Cable|Side of the shoulders|12-20|One arm at a time. Slowly down.
frontraise|Front raise|Shoulders|Dumbbell|Front of the shoulders|10-15|Up to eye height. No swinging.
reardelt|Rear delt fly machine|Shoulders|Machine|Back of the shoulders|12-20|Face the pad. Open the arms wide, slowly back.
dbrear|Dumbbell rear delt fly|Shoulders|Dumbbell|Back of the shoulders|12-20|Lean forward. Open the arms wide, light weight.
upright|Dumbbell upright row|Shoulders|Dumbbell|Shoulders, traps|10-15|Elbows lead, up to chest height only.
curl|Dumbbell curl|Biceps|Dumbbell|Biceps|10-15|Elbows stay at your sides. No swinging.
altcurl|Alternating dumbbell curl|Biceps|Dumbbell|Biceps|10-15|One arm, then the other. Turn the palm up.
hammer|Hammer curl|Biceps|Dumbbell|Biceps, forearms|10-15|Thumbs up, like holding a hammer.
inccurl|Incline dumbbell curl|Biceps|Dumbbell|Biceps|10-15|Lie back on the bench. Arms hang straight down.
conc|Concentration curl|Biceps|Dumbbell|Biceps|10-15|Elbow against the inner thigh. Slow.
preacherdb|Dumbbell preacher curl|Biceps|Dumbbell|Biceps|10-15|Upper arm flat on the pad. Don’t drop the weight.
bbcurl|Barbell curl|Biceps|Barbell|Biceps|8-12|Elbows still. Don’t lean back.
ezcurl|EZ-bar curl|Biceps|Barbell|Biceps|8-12|The bent bar is kinder to the wrists.
cablecurl|Cable curl|Biceps|Cable|Biceps|10-15|Elbows at your sides, slowly down.
ropecurl|Rope hammer curl|Biceps|Cable|Biceps, forearms|10-15|Thumbs up. Pull the rope apart at the top.
preacher|Preacher curl machine|Biceps|Machine|Biceps|10-15|Upper arms flat on the pad.
zottman|Zottman curl|Biceps|Dumbbell|Biceps, forearms|10-12|Palms up on the way up, palms down on the way down.
wrist|Wrist curl|Biceps|Dumbbell|Forearms|12-20|Forearms on the thighs. Only the wrists move.
pushdown|Triceps pushdown, bar|Triceps|Cable|Triceps|10-15|Elbows fixed. Straighten the arms fully.
ropepush|Triceps pushdown, rope|Triceps|Cable|Triceps|10-15|Elbows fixed. Pull the rope apart at the bottom.
dbover|Overhead dumbbell extension|Triceps|Dumbbell|Triceps|10-15|Both hands on one dumbbell. Lower it behind the head.
onearmover|One-arm overhead extension|Triceps|Dumbbell|Triceps|10-15|Elbow points up and stays still.
dbskull|Lying dumbbell extension|Triceps|Dumbbell|Triceps|10-15|Lie down. Only the forearms move.
skull|Skull crusher, EZ-bar|Triceps|Barbell|Triceps|8-12|Bar to the forehead, slowly. Elbows still.
tkick|Triceps kickback|Triceps|Dumbbell|Triceps|12-15|Lean forward, upper arm still. Straighten fully.
ropeover|Overhead rope extension|Triceps|Cable|Triceps|10-15|Face away from the cable. Elbows by the ears.
closebench|Close-grip bench press|Triceps|Barbell|Triceps, chest|6-10|Hands at shoulder width. Elbows close to the body.
benchdip|Bench dip|Triceps|No equipment|Triceps|8-15|Back close to the bench. Stop if the shoulder hurts.
tdips|Triceps dips|Triceps|No equipment|Triceps, chest|6-12|Body upright, elbows back.
machtri|Triceps machine|Triceps|Machine|Triceps|10-15|Elbows on the pad, straighten fully.
closepush|Close push-up|Triceps|No equipment|Triceps, chest|8-15|Hands under the chest, elbows close.
plank|Plank|Core|No equipment|Belly, deep core|30-45 s|Ribs down, squeeze the glutes. Keep breathing.
sideplank|Side plank|Core|No equipment|Side of the belly|20-40 s|Hips up, body straight. Count each side.
crunch|Crunch|Core|No equipment|Belly|10-20|Lift the shoulders, not the neck. Breathe out on the way up.
cablecrunch|Cable crunch|Core|Cable|Belly|10-15|Roll down with the belly, hips stay still.
kneeraise|Hanging knee or leg raise|Core|No equipment|Lower belly|8-15|Bent knees are easier. No swinging.
lyingleg|Lying leg raise|Core|No equipment|Lower belly|10-15|Lower back stays on the bench.
deadbug|Dead bug|Core|No equipment|Deep core|8-12|Lower back pressed to the floor. Slow.
russian|Russian twist|Core|No equipment|Side of the belly|12-20|Turn the chest, not only the arms.
abmachine|Crunch machine|Core|Machine|Belly|10-15|Pull with the belly, not the arms.
abroller|Ab roller|Core|No equipment|Whole core|6-12|From the knees. Only as far as the back stays flat.
mountain|Mountain climbers|Core|No equipment|Core, heart|20-40|Hips low, knees fast to the chest.
bicycle|Bicycle crunch|Core|No equipment|Belly, sides|12-20|Elbow to the other knee. Slow.`.split('\n').map(l=>{const[id,n,g,eq,m,r,c]=l.split('|');return{id,n,g,eq,m,r:r.replace(' s','').split('-').map(Number),sec:/ s$/.test(r)?1:0,c}});
const GROUPS=['Legs','Chest','Back','Shoulders','Biceps','Triceps','Core'],EQUIP=['Dumbbell','Barbell','Machine','Cable','No equipment'];
// Ready workouts: exercise and number of sets.
const WORK={A:{n:'Lift A',l:[['squat',3],['bench',3],['pulldown',3],['rdl',3],['ohp',2],['curl',2],['pushdown',2],['plank',2]]},
B:{n:'Lift B',l:[['legpress',3],['incline',3],['row',3],['legcurl',3],['lateral',2],['hammer',2],['dbover',2],['kneeraise',2]]},
D:{n:'Dumbbell workout',l:[['goblet',3],['pushup',3],['dbrow',3],['dbrdl',3],['ohp',2],['altcurl',2],['dbover',2]]},
H:{n:'Home, no equipment',l:[['pushup',3],['bwsquat',3],['bridge',3],['benchdip',2],['plank',3],['mountain',2]]}};
const CARDIO=[['run','Run-walk outside'],['tread','Run-walk on the treadmill'],['incline','Incline walk, sweaty'],['bike','Bike'],['row','Rower'],['walk','Walk'],['other','Other sport']];
// Food bank: id | name | one serving | protein g | kcal | group | photo. Estimates. Recipes are below.
const FOOD=`platec|Desi plate with meat|200 g meat, 2 roti, sabzi, raita|60|890|Meals|plate
salan|Chicken salan + 1 roti|150 g meat|41|500|Meals|salan
karahi|Chicken karahi|200 g meat, no roti|50|520|Meals|karahi
tikka|Chicken tikka|200 g|50|400|Meals|tikka
keema|Keema + 1 roti + Skyr|150 g keema, 100 g Skyr|48|560|Meals|keema
roll|Chicken roti roll + Skyr|150 g chicken, 1 roti, 100 g Skyr|52|480|Meals|roll
platef|White fish plate|300 g Alaska-Seelachs, rice, Skyr raita|55|550|Meals|fish
salmon|Salmon plate|2 pieces, rice, Skyr chutney|64|850|Meals|salmon
steakp|Steak plate|200 g beef, small rice, broccoli|55|600|Meals|steak
eggs|3 eggs + 1 roti + Skyr|with 150 g Skyr|39|480|Meals|eggs
omelette|Omelette, 3 eggs|1 tsp oil, vegetables|19|290|Meals|omelette
skyrb|Skyr bowl|250 g Skyr, 40 g oats, 100 g berries|34|355|Meals|skyrb
biryani|Chicken biryani|1 plate|35|750|Meals|biryani
pulao|Pulao with meat|1 plate|28|600|Meals|pulao
nihari|Nihari|1 bowl, no roti|40|550|Meals|nihari
haleem|Haleem|1 bowl|25|400|Meals|haleem
small|Small desi plate|100 g meat, 1 roti|32|480|Meals|plate
chai|Chai, no sugar|1 cup|2|50|Drinks|chai
chais|Chai with sugar|1 cup, 1 spoon|2|70|Drinks|chai
coffee|Coffee with milk|1 cup|2|40|Drinks|coffee
shake|Berry Skyr shake|200 ml milk, 250 g Skyr, banana, berries|36|400|Drinks|shake
lassi|Namkeen lassi|250 g Skyr, water, salt, zeera|28|155|Drinks|lassi
wheyw|Whey in water|1 scoop, 30 g|23|113|Drinks|whey
wheym|Whey in milk|1 scoop, 200 ml milk 1.5%|30|206|Drinks|whey
milk|Milk 1.5%|1 glass, 200 ml|7|94|Drinks|milk
cola|Cola zero|1 can|0|1|Drinks|cola
chicken|Chicken, cooked|100 g, no sauce|25|200|Meat, fish|chicken
beef|Beef, cooked|100 g, lean|25|200|Meat, fish|beef
keema1|Keema, plain|100 g cooked|22|250|Meat, fish|keema
fish1|White fish, cooked|100 g|22|150|Meat, fish|fish
salmon1|Salmon, 1 piece|125 g raw|25|300|Meat, fish|salmon
tuna|Tuna can|in water, drained|25|110|Meat, fish|tuna
kebab|Seekh kebab|1 kebab, 80 g|15|190|Meat, fish|kebab
egg|Boiled egg|1 egg|6|75|Eggs, dairy|egg
skyr|Skyr|250 g|28|155|Eggs, dairy|skyr
quark|Magerquark|250 g|30|170|Eggs, dairy|quark
raita|Dahi or raita|150 g|6|104|Eggs, dairy|raita
paneer|Paneer|100 g|18|300|Eggs, dairy|paneer
roti|Roti|1, no oil|4|120|Roti, rice, daal|roti
paratha|Paratha|1|5|300|Roti, rice, daal|paratha
rice|Rice|1 cup cooked|4|200|Roti, rice, daal|rice
daal|Daal|1 bowl, 200 g|10|230|Roti, rice, daal|daal
chana|Chana salan|1 bowl, 200 g|12|270|Roti, rice, daal|chana
oats|Oats|40 g dry|5|150|Roti, rice, daal|oats
bread|Wholemeal bread|1 slice|4|100|Roti, rice, daal|bread
sabzi|Sabzi|1 bowl|4|130|Fruit, veg, nuts|sabzi
salad|Salad or kachumber|1 bowl|1|35|Fruit, veg, nuts|salad
fruit|Fruit|1 piece|1|90|Fruit, veg, nuts|apple
banana|Banana|1|1|105|Fruit, veg, nuts|banana
berries|Berries|100 g|1|50|Fruit, veg, nuts|berries
dates|Dates|3 small|1|70|Fruit, veg, nuts|dates
nuts|Almonds or nuts|1 handful, 30 g|6|180|Fruit, veg, nuts|nuts
doner|Chicken döner|in bread|35|700|Outside, sweets|doner
burger|Burger|single patty|30|650|Outside, sweets|burger
fries|Fries|half a box, with dip|4|400|Outside, sweets|fries
pizza|Pizza|2 slices|22|550|Outside, sweets|pizza
samosa|Samosa|1|4|260|Outside, sweets|samosa
pakora|Pakora|5 pieces|6|300|Outside, sweets|pakora
cake|Cake or biscuits|1 slice or 3 biscuits|4|250|Outside, sweets|cake
mithai|Mithai or dessert|1 piece|3|200|Outside, sweets|mithai
oil|Cooking oil|1 tablespoon|0|120|Cooking|oil
onion|Onion and tomato|1 of each|2|65|Cooking|salad`.split('\n').map(l=>{const[id,n,s,p,k,g,img]=l.split('|');return{id,n,s,p:+p,k:+k,g,img}});
const CATS=['Meals','Drinks','Meat, fish','Eggs, dairy','Roti, rice, daal','Fruit, veg, nuts','Outside, sweets','Cooking'];
const RECIPE={
shake:'1. Pour 200 ml milk 1.5% in first.\n2. Add 250 g Skyr, 1 banana, 50 g raspberries, 50 g blueberries.\n3. Blend 30–40 seconds. Too thick? A splash of milk.',
lassi:'Blend 250 g Skyr or Magerquark with cold water, salt and roasted cumin (zeera).',
skyrb:'250 g Skyr, 40 g oats, 100 g frozen berries. Thaw the berries in the fridge overnight.',
salmon:'1. Out of the fridge 15 minutes before. Pat dry.\n2. Masala on the flesh side. No oil needed.\n3. Air fryer 180 °C, skin down, 13–15 minutes. Light pink and flaky means done.\n4. Chutney: 100 g Skyr, mint (pudina), coriander (dhania), green chilli, lemon, salt, cumin (zeera).',
platef:'1. Thaw 300 g Alaska-Seelachs. Press it very dry.\n2. Lemon, salt, red chilli, turmeric (haldi), carom seeds (ajwain), garlic, 1 tsp oil.\n3. Air fryer 200 °C, 10–12 minutes, until white and flaky.\n4. With ¾ cup rice and 100 g Skyr raita.',
tikka:'1. Per plate: 275 g raw chicken breast in pieces.\n2. Yoghurt, lemon, ginger, garlic, tikka masala, salt. Rest 2 hours or overnight.\n3. Air fryer 200 °C, 12–15 minutes, turn once. No pink inside.',
salan:'For 4 plates: 1.1 kg raw boneless chicken.\n1. Fry onions in 2 measured tablespoons of oil.\n2. Ginger, garlic, tomatoes, masala. When it sticks, add a splash of water, not oil.\n3. Add the chicken, cook with the lid on until done.\n4. Skim the oil off the top before serving.',
karahi:'For 2 plates: 550 g raw chicken, 1 tablespoon oil, 4 tomatoes, ginger, green chilli, black pepper. High heat, splash of water when it sticks. Fresh coriander (dhania) at the end.',
keema:'For 3 plates: 600 g lean mince, 1 tablespoon oil, onion, ginger, garlic, masala, 200 g peas (matar). Brown the mince first, pour off the fat, then add the rest.',
roll:'Warm 150 g leftover chicken. 1 roti, onion, cucumber (kheera), mint chutney (pudina). 100 g Skyr on the side.',
omelette:'3 eggs, onion (pyaaz), tomato (tamatar), capsicum (Shimla mirch), green chilli. 1 tsp oil, medium heat.',
steakp:'Hüftsteak, about 2 cm thick. Salt, pepper, 1 tsp oil. Air fryer 200 °C: about 6 minutes, turn, 4 more. Rest 5 minutes, slice against the grain. Frozen broccoli goes in 10 minutes earlier.',
raita:'150 g dahi (or half Skyr for more protein), cucumber (kheera), salt, roasted cumin (zeera).',
daal:'Half a cup of dry daal makes about 2 bowls. 1 tsp ghee with garlic and cumin (zeera) at the end. Add chicken or eggs: daal alone is not a protein meal.'};
// Ingredients to buy for one week: id | name | amount | what it is for | shelf | photo.
const BUY=`chicken|Halal chicken|2 kg|Salan, tikka, roti roll|Butcher and fish|chicken
keema|Lean halal keema|500 g|Keema with peas (matar)|Butcher and fish|keema
seelachs|White fish: Alaska-Seelachs, frozen|1 pack|One dinner, 300 g on your plate|Butcher and fish|fish
salmon|Salmon with skin (Lachsfilet)|500 g|One dinner|Butcher and fish|salmon
tuna|Tuna in water (Thunfisch in Wasser)|4 cans|When you have no time to cook|Butcher and fish|tuna
skyr|Skyr, plain (Natur)|3 kg|Daily shake, raita, lassi|Fridge|skyr
eggs|Eggs|20|Morning, omelette|Fridge|egg
milk|Milk 1.5%|2 litres|Daily shake|Fridge|milk
dahi|Dahi (Joghurt mild)|500 g|With dinner|Fridge|raita
berries|Frozen berries, no sugar|1 kg|Daily shake|Fruit and vegetables|berries
banana|Bananas|7|Daily shake|Fruit and vegetables|banana
apple|Apples or clementines|7|Snack instead of cake|Fruit and vegetables|apple
masala|Onion, tomato, ginger, garlic|1 week|The masala|Fruit and vegetables|salad
kheera|Cucumber (kheera), lemon, chilli|1 week|Kachumber, raita, fish|Fruit and vegetables|salad
herbs|Mint (pudina), coriander (dhania)|1 bunch each|Chutney, on top of salan|Fruit and vegetables|sabzi
palak|Spinach (palak), peas (matar), frozen|1 bag each|Half of your plate|Fruit and vegetables|sabzi
atta|Wholemeal flour (Vollkorn)|1 kg|Roti|Dry food|roti
rice|Basmati rice|1 kg|¾ cup cooked on a rice day|Dry food|rice
daal|Daal|500 g|With chicken or eggs|Dry food|daal
oats|Oats (Haferflocken)|500 g|Skyr bowl|Dry food|oats
oil|Rapeseed oil (Rapsöl)|1 bottle|1 measured tablespoon per dish|Dry food|oil
whey|Whey protein, halal|1 bag|Only on days short of protein|Dry food|whey`.split('\n').map(l=>{const[id,n,q,w,g,img]=l.split('|');return{id,n,q,w,g,img}});
