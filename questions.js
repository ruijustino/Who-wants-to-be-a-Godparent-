// Each row: category index, prompt, best, good, questionable, terrible. Original fan-written material.
const CATEGORIES=['Our Demise','Diaper Daily Double','Birds & Bees','Tooth Fairy, Santa & Bigfoot','Bedtime Story','Learning to Drive','Discipline','Potty Training',"First Words","Heartbreak","First Day of School","Friendship"];
const BANK=[
[0,'Marvin misses his parents on his birthday. What do you do?','Listen and make space for his feelings, then share a happy memory.','Organize a family gathering and let him choose whether to join.','Distract him with a huge party.','Declare birthdays officially cancelled.'],
[0,'Marvin asks what his parents were like at his age.','Share honest, loving stories and invite questions.','Show him old family photographs.','Give a three-hour chronological lecture.','Invent a story about them being secret agents.'],
[0,'Marvin wants to keep an old sweater belonging to Marshall.','Let him keep it and ask what it means to him.','Put it somewhere safe with his other keepsakes.','Frame it without asking him.','Trade it for a collector’s suit.'],
[0,'Marvin is worried about moving to a new school.','Listen, visit the school together and make a plan.','Introduce him to a friendly classmate.','Buy him an extravagant backpack.','Tell him to establish dominance on day one.'],
[0,'A relative disagrees with your plans for Marvin.','Discuss his needs respectfully and involve appropriate caregivers.','Ask a trusted family member to mediate.','Send a very long email defending yourself.','Settle it with a game show.'],
[2,'Marvin asks where babies come from.','Give a truthful, age-appropriate explanation.','Read an age-appropriate book together.','Draw an excessively detailed family tree.','Tell him babies are delivered by a limousine.'],
[2,'Teenage Marvin has his first crush.','Listen and discuss kindness, respect and boundaries.','Tell him it is normal to feel nervous.','Write an elaborate romantic speech for him.','Hand him a copy of the Playbook.'],
[2,'Marvin asks about a confusing rumor from school.','Ask what he heard and correct misconceptions calmly.','Find a reliable age-appropriate resource together.','Avoid the topic until next week.','Tell him every rumor is true.'],
[2,'Marvin gets his first rejection.','Validate his feelings and encourage respect for the other person.','Offer to spend time doing something he enjoys.','Explain your entire romantic history.','Suggest a revenge makeover.'],
[2,'Marvin asks why people have different kinds of families.','Explain that families can look different and love matters.','Share examples from books and friends.','Give a complicated sociology lecture.','Insist all families must look identical.'],
[3,'Marvin asks if Santa is real.','Explore what he thinks and respond honestly with sensitivity.','Explain the tradition of giving and imagination.','Change the subject to reindeer biology.','Demand a signed affidavit from Santa.'],
[3,'Marvin loses a tooth at a restaurant.','Reassure him and help him make a little tooth fairy note.','Celebrate with a small family tradition.','Offer to reimburse the tooth at market value.','Call a press conference.'],
[3,'Marvin thinks he saw Bigfoot in the garden.','Take his curiosity seriously and investigate safely together.','Explain how shadows can look surprising.','Create a lengthy documentary about the sighting.','Announce that Bigfoot now owes rent.'],
[3,'A classmate makes fun of Marvin for believing a story.','Comfort him and discuss respecting different beliefs.','Help him practice a calm response.','Draft a formal debate for recess.','Start a rival mythology club to defeat the classmate.'],
[3,'Marvin wants to invent a new holiday tradition.','Create a fun, inclusive tradition together.','Let him choose a special family activity.','Design a complicated annual ceremony.','Require everyone to wear suits for a week.'],
[4,'Marvin asks for a story about a brave dragon.','Tell a story where courage includes asking for help.','Invent a fun adventure with a happy ending.','Describe the architectural history of castles.','Tell him the dragon sells insurance.'],
[4,'Marvin wants the same bedtime story for the tenth night.','Enjoy the routine and invite him to tell part of it.','Read it again and offer a new book tomorrow.','Negotiate a formal reading contract.','Replace the book with a tax manual.'],
[4,'Marvin is afraid of monsters under his bed.','Acknowledge the fear and help him feel safe.','Check the room together and use a nightlight.','Present a scientific paper on monsters.','Tell him the monsters have a union meeting tonight.'],
[4,'Marvin wants to be the hero in tonight’s story.','Let him choose what the hero does and build the story together.','Tell an adventure starring Marvin.','Make him wait through a long prologue.','Make yourself the hero instead.'],
[4,'Marvin cannot settle down at bedtime.','Keep a calm routine and check what is bothering him.','Read quietly together for a few minutes.','Offer increasingly elaborate bedtime negotiations.','Start a dance party.'],
[5,'Marvin is nervous before his first driving lesson.','Encourage qualified instruction and safe gradual practice.','Help him review basic road rules.','Give him a motivational speech lasting an hour.','Tell him confidence is a substitute for practice.'],
[5,'Marvin fails his driving test.','Review feedback calmly and plan more practice.','Remind him that setbacks are normal.','Complain about the examiner for an hour.','Suggest buying a trophy anyway.'],
[5,'Marvin wants to drive friends home while exhausted.','Arrange a safe alternative ride and explain fatigue risk.','Encourage him to rest and postpone the trip.','Give him a lecture without arranging transport.','Tell him loud music fixes fatigue.'],
[5,'Marvin wants his first car.','Discuss safety, budget and realistic responsibilities.','Compare reliable options together.','Insist on a car matching your favorite building.','Choose solely by how impressive it looks.'],
[5,'Marvin is distracted by his phone while parked before driving.','Help him set navigation and put the phone away before moving.','Suggest enabling driving focus mode.','Deliver a lengthy speech about technology.','Tell him multitasking is legendary.'],
[6,'Marvin breaks a vase and admits it.','Thank him for honesty and help him make amends safely.','Explain why care matters and agree on a consequence.','Give him a long lecture.','Punish him for admitting it.'],
[6,'Marvin sneaks out to a party.','Check his safety, discuss trust and agree on reasonable consequences.','Set clear boundaries and a temporary restriction.','Ground him for a month without discussion.','Congratulate him for sneaking out.'],
[6,'Marvin refuses to share a toy.','Help him practice taking turns while respecting boundaries.','Model sharing with another toy.','Give a lecture about property rights.','Confiscate every toy forever.'],
[6,'Marvin has a tantrum in a shop.','Stay calm, keep him safe and help him regulate.','Take a quiet break outside together.','Argue about the tantrum in public.','Buy everything in the shop to stop it.'],
[6,'Marvin lies about finishing homework.','Explore why, set expectations and help him make a plan.','Ask him to finish it with support.','Write a dramatic speech about honesty.','Do all his homework for him.'],
[7,'Marvin has an accident during potty training.','Reassure him, clean up calmly and continue without shame.','Offer fresh clothes and a gentle reminder.','Make an elaborate progress chart on the spot.','Announce the accident to everyone.'],
[7,'Marvin is afraid of the toilet flushing.','Let him gradually get comfortable without forcing him.','Offer a child-friendly alternative while he adjusts.','Explain plumbing for forty minutes.','Flush repeatedly to prove a point.'],
[7,'Marvin refuses to use the potty before leaving home.','Offer a calm opportunity and plan for bathroom breaks.','Pack spare clothes just in case.','Delay the trip indefinitely.','Declare a bathroom competition.'],
[7,'Marvin successfully uses the potty for the first time.','Praise his effort warmly without pressure.','Celebrate with a small sticker.','Commission an elaborate commemorative plaque.','Demand he repeat it immediately for applause.'],
[7,'Marvin loses interest in potty training.','Follow his readiness and check for discomfort or stress.','Take a short break and try again later.','Create a strict training timetable.','Threaten to cancel his birthday.'],
[8, "Marvin says his first word and it sounds like Barney. What do you do?", "Celebrate and tell his parents about the milestone.", "Record it if he says it again.", "Spend the day trying to make him say your name.", "Demand a recount."],
[8, "Marvin is learning to say hello. How do you help?", "Talk and play with him naturally.", "Read a simple picture book together.", "Make him repeat a word twenty times.", "Teach him a sales pitch."],
[8, "Marvin invents a word for his favorite toy.", "Use his word while gently modeling the real one.", "Ask him to show you what he means.", "Correct him every single time.", "Register it as a trademark."],
[8, "Marvin says something embarrassing in public.", "Stay calm and model a more appropriate phrase.", "Redirect him to another topic.", "Give him a long lecture in the shop.", "Put it on a T-shirt."],
[8, "Marvin has trouble expressing what he wants.", "Listen patiently and offer simple words or gestures.", "Give him two choices to point to.", "Guess everything for him without listening.", "Tell him to submit a written request."],
[9, "Marvin comes home after his first breakup.", "Listen without judging and let him set the pace.", "Offer his favorite meal and company.", "Tell him your entire dating history.", "Arrange a revenge date."],
[9, "Marvin wants to text his ex repeatedly.", "Discuss respecting boundaries and taking time away.", "Suggest putting the phone away for tonight.", "Write a dramatic farewell speech for him.", "Send messages on his behalf."],
[9, "Marvin thinks he will never fall in love again.", "Acknowledge his hurt and remind him feelings can change.", "Invite him out with friends.", "Give him a lecture on probability.", "Book him a wedding venue to prove him wrong."],
[9, "Marvin sees his ex with someone new.", "Help him process his feelings without blaming anyone.", "Suggest taking a walk together.", "Analyze their relationship for hours.", "Challenge the new partner to a duel."],
[9, "Marvin asks whether he should stay friends with his ex.", "Help him consider boundaries and whether he feels ready.", "Suggest giving it some time.", "Make a complicated decision chart.", "Decide for him."],
[10, "Marvin is nervous on his first day of school.", "Listen and practice the morning routine together.", "Walk him to the entrance and reassure him.", "Promise school will always be easy.", "Enroll yourself in his class."],
[10, "Marvin cannot find anyone to sit with at lunch.", "Listen and help him practice joining a group.", "Ask a teacher to help him connect.", "Buy lunch for the entire class.", "Reserve a table with a velvet rope."],
[10, "Marvin forgets his school bag.", "Help him solve the problem and build a routine.", "Bring it if practical.", "Pack everything for him forever.", "Declare school cancelled."],
[10, "Marvin brings home his first disappointing grade.", "Discuss what was difficult and plan support.", "Encourage him to try again.", "Compare his grade with everyone else’s.", "Frame the grade upside down."],
[10, "Marvin is excited about his first school play.", "Encourage him and help him practice if he wants.", "Attend and cheer him on.", "Rehearse his lines for him every night.", "Demand a starring role yourself."],
[11, "Marvin argues with his best friend.", "Help him listen, explain his feelings and make amends.", "Give him time to cool down.", "Write his apology for him.", "Declare a lifelong rivalry."],
[11, "Marvin feels left out of a birthday party.", "Validate his feelings and help him plan something enjoyable.", "Offer to spend time together.", "Call every parent to investigate.", "Throw a competing party."],
[11, "A friend pressures Marvin to break a rule.", "Practice saying no and discuss safe choices.", "Encourage him to seek a trusted adult.", "Forbid all friendships.", "Tell him to negotiate a better deal."],
[11, "Marvin wants to lend his favorite toy to a friend.", "Discuss sharing and what he feels comfortable with.", "Suggest lending it for a short time.", "Insist he lend every toy.", "Draw up a rental contract."],
[11, "Marvin’s friend is moving away.", "Help him say goodbye and find ways to stay in touch.", "Make a memory book together.", "Promise they will never drift apart.", "Buy the house next door."],
[0, "Marvin finds an old family video.", "Watch together and let him ask questions.", "Save a copy for him.", "Turn it into a compulsory weekly screening.", "Sell tickets to a premiere."],
[2, "Marvin asks how to tell someone he likes them.", "Discuss kindness and accepting their response.", "Help him find simple honest words.", "Write an elaborate declaration.", "Hire a marching band."],
[3, "Marvin asks why the tooth fairy forgot to visit.", "Respond gently and find a way to repair the disappointment.", "Leave a note the next evening.", "Invent an elaborate scheduling crisis.", "Blame his dentist."],
[4, "Marvin wants to make up his own ending to a story.", "Let him lead and enjoy his imagination.", "Offer a few ideas if asked.", "Correct every plot hole.", "Demand a sequel contract."],
[5, "Marvin is nervous about driving in rain.", "Practice gradually with qualified supervision and safe conditions.", "Review safe driving advice together.", "Tell him to just stop worrying.", "Suggest pretending the rain is not there."],
[6, "Marvin interrupts a conversation repeatedly.", "Teach him a polite way to get attention and practice it.", "Remind him gently to wait.", "Ignore him all evening.", "Give him a microphone."],
[7, "Marvin is embarrassed about an accident at daycare.", "Reassure him privately and arrange a calm cleanup.", "Pack extra clothes for next time.", "Bring it up at dinner repeatedly.", "Make an announcement."]
];

// Dedicated rapid-fire questions, excluded from the regular wheel.
const LIGHTNING_START = BANK.length;
BANK.push(
[8,"Marvin says his first word. What do you do?","Smile and say it back.","Record the moment.","Correct his pronunciation.","Demand that he say your name."],
[9,"Marvin gets dumped. First move?","Listen to him.","Offer ice cream.","Give a long lecture.","Call his ex."],
[7,"Potty accident. Your reaction?","Reassure him.","Grab spare clothes.","Sigh loudly.","Tell the whole room."],
[4,"One more bedtime story?","Read a short story.","Promise one tomorrow.","Negotiate for ten minutes.","Start a movie marathon."],
[10,"First day of school. He is scared.","Reassure him and say goodbye.","Help him meet the teacher.","Give him a speech.","Skip school forever."],
[11,"His friend is upset. What do you teach him?","Listen and be kind.","Offer help.","Change the subject.","Win the argument."],
[5,"He wants to drive without a seatbelt.","Insist on buckling up.","Explain the safety rule.","Argue about the fine.","Let him drive anyway."],
[6,"He admits breaking a rule.","Thank him for being honest.","Discuss consequences.","Give a long lecture.","Punish the honesty."],
[3,"He loses his first tooth.","Reassure and celebrate.","Take a photo.","Appraise the tooth.","Call the news."],
[8,"He tries a new word and gets it wrong.","Repeat it gently.","Encourage him to try again.","Correct him repeatedly.","Laugh at him."]
);

// Character-inspired original answer choices, ordered by score.
const CHARACTER_ANSWERS = [
  [
    "I'd tell him my favorite story about his dad, then let him talk.",
    "I'd make pancakes and stay with him if he wants company.",
    "I'd rent out MacLaren's for the biggest birthday ever.",
    "I'd declare birthdays a terrible invention."
  ],
  [
    "I'd tell him how they met, including the embarrassing bits.",
    "I'd dig out the old photos and let him ask questions.",
    "I'd start with the history of Wesleyan, naturally.",
    "I'd say they were undercover spies."
  ],
  [
    "Let him wear it. That sweater means something.",
    "I'd keep it safe and let him take it whenever he wants.",
    "I'd have it mounted like a museum exhibit.",
    "I'd swap it for a tiny Italian suit."
  ],
  [
    "I'd walk him through the school before his first day.",
    "I'd introduce him to a kid who seems friendly.",
    "I'd give him a speech about new beginnings.",
    "I'd buy him a backpack with his own logo."
  ],
  [
    "I'd sit down with the family and talk about what Marvin needs.",
    "I'd get someone neutral to help settle it.",
    "I'd write a twelve-page argument with footnotes.",
    "I'd settle custody disputes with a game show."
  ],
  [
    "I'd give him a straight answer, appropriate for his age.",
    "I'd find a picture book and read it with him.",
    "I'd start with a diagram of the entire Mosby family tree.",
    "I'd tell him the stork arrives in a limo."
  ],
  [
    "I'd tell him to be himself and respect the other person's feelings.",
    "I'd say being nervous is normal and offer some practical advice.",
    "I'd help him compose an epic declaration of love.",
    "I'd hand him the Playbook. Actually, maybe not."
  ],
  [
    "I'd ask what he heard and give him the facts.",
    "I'd find a book that explains it properly.",
    "I'd pretend I suddenly have to anchor the news.",
    "I'd claim every school rumor is true."
  ],
  [
    "I'd listen. Believe me, I've been there.",
    "I'd take him out for burgers and let him talk when he's ready.",
    "I'd recount every breakup I've ever had.",
    "I'd plan a dramatic comeback outfit just to impress his crush."
  ],
  [
    "I'd explain that every family has its own story, and love matters.",
    "I'd point out the different families we know.",
    "I'd turn it into a lecture on social history.",
    "I'd insist all families need a guy in a suit."
  ],
  [
    "I'd ask what he thinks and be honest without ruining the fun.",
    "I'd explain why people enjoy the tradition.",
    "I'd investigate Santa's flight path like a news report.",
    "I'd demand Santa sign a confidentiality agreement."
  ],
  [
    "I'd reassure him and help write a note to the tooth fairy.",
    "I'd put a little envelope under his pillow.",
    "I'd calculate the tooth's value with compound interest.",
    "I'd announce the first annual Marvin Tooth Awards."
  ],
  [
    "I'd grab a flashlight and investigate safely with him.",
    "I'd show him how shadows can look like monsters.",
    "I'd pitch a six-part Bigfoot documentary.",
    "I'd charge Bigfoot rent."
  ],
  [
    "I'd remind him he doesn't have to believe what everyone else does.",
    "I'd help him come up with a calm comeback.",
    "I'd prepare him for a formal debate at recess.",
    "I'd start an exclusive Bigfoot believers club."
  ],
  [
    "I'd let him invent a tradition we can all enjoy.",
    "I'd suggest a yearly trip for pancakes.",
    "I'd write a rulebook longer than the Bro Code.",
    "I'd mandate Suit Week for the entire family."
  ],
  [
    "I'd tell him about a dragon who learns that asking for help is brave.",
    "I'd make up a funny Canadian dragon adventure.",
    "I'd explain medieval castle architecture before the story starts.",
    "The dragon is a highly successful suit salesman. End of story."
  ],
  [
    "I'd read it again and let him tell his favorite part.",
    "I'd read it tonight and suggest a new book tomorrow.",
    "I'd negotiate a binding bedtime-story contract.",
    "I'd replace it with my autobiography."
  ],
  [
    "I'd tell him he's safe and help him calm down.",
    "I'd check under the bed with him and switch on a nightlight.",
    "I'd explain the statistical improbability of monsters.",
    "I'd tell him the monsters have a reservation at MacLaren's."
  ],
  [
    "I'd let him choose what happens to his hero.",
    "I'd invent a story where he saves the day.",
    "I'd spend twenty minutes explaining the hero's backstory.",
    "I'd make myself the hero. Obviously."
  ],
  [
    "I'd keep things quiet and find out what's bothering him.",
    "I'd sit beside him and read something calm.",
    "I'd draw up a comprehensive sleep schedule.",
    "I'd start a living-room dance party."
  ],
  [
    "I'd arrange proper lessons and tell him nobody starts out perfect.",
    "I'd go over the road rules with him first.",
    "I'd deliver a speech about the freedom of the open road.",
    "I'd buy him driving gloves before he learns to drive."
  ],
  [
    "I'd tell him one bad test doesn't define him and arrange more practice.",
    "I'd review the examiner's notes with him.",
    "I'd write an angry letter about the examiner's judgment.",
    "I'd buy him a trophy for looking confident."
  ],
  [
    "I'd get him and his friends a ride home. No debate.",
    "I'd tell him to sleep over and drive another day.",
    "I'd give him a speech about responsibility without arranging a ride.",
    "I'd offer him a tiny chauffeur hat instead of solving the problem."
  ],
  [
    "I'd compare safe cars he can actually afford.",
    "I'd help him make a shortlist and check the running costs.",
    "I'd pick a car that matches the Chrysler Building.",
    "I'd choose the one that looks best with a suit."
  ],
  [
    "I'd have him put the phone away and set the route before driving.",
    "I'd show him how to turn on driving focus.",
    "I'd launch into a lecture about the decline of conversation.",
    "I'd offer him a luxury phone case as the solution."
  ],
  [
    "I'd thank him for telling me and help him make it right.",
    "I'd explain the consequence and help him clean up safely.",
    "I'd give him a speech about the history of the vase.",
    "I'd invoice him for emotional damages."
  ],
  [
    "I'd make sure he's safe, then talk about trust and consequences.",
    "I'd set a curfew and a reasonable restriction.",
    "I'd ground him for a month without hearing him out.",
    "I'd ask how he managed to get past the front door."
  ],
  [
    "I'd show him how to take turns without making him give up everything.",
    "I'd find a second toy and demonstrate sharing.",
    "I'd explain property law using toy blocks.",
    "I'd establish an exclusive toy-membership club."
  ],
  [
    "I'd get him somewhere quiet and help him settle down.",
    "I'd step outside with him until he's calmer.",
    "I'd try to debate him in the cereal aisle.",
    "I'd buy the entire shelf to end the argument."
  ],
  [
    "I'd find out why he lied and help him get back on track.",
    "I'd sit with him while he finishes the homework.",
    "I'd deliver my definitive speech on integrity.",
    "I'd do it myself and sign his name."
  ],
  [
    "No big deal, buddy. Let's get you cleaned up.",
    "I'd grab spare clothes and carry on.",
    "I'd redesign the entire potty-training schedule.",
    "I'd commission a commemorative accident certificate."
  ],
  [
    "I'd let him get used to the noise at his own pace.",
    "I'd offer a quieter option for now.",
    "I'd explain the engineering behind the toilet.",
    "I'd nickname the toilet Captain Flush and expect that to fix it."
  ],
  [
    "I'd offer a bathroom break and plan stops along the way.",
    "I'd pack spare clothes before we go.",
    "I'd postpone the whole outing until he agrees.",
    "I'd establish a potty-training leaderboard."
  ],
  [
    "I'd tell him I'm proud of him without making a huge deal.",
    "I'd give him a sticker and a high five.",
    "I'd design a plaque for the bathroom wall.",
    "I'd host a red-carpet ceremony for his achievement."
  ],
  [
    "I'd back off for a bit and check whether something is bothering him.",
    "I'd take a break and try again later.",
    "I'd create a color-coded training spreadsheet.",
    "I'd propose a motivational suit for the potty."
  ],
  [
    "I'd celebrate and tell his parents, even if it wasn't my name.",
    "I'd try to capture it on camera next time.",
    "I'd spend the afternoon campaigning for Uncle Ted.",
    "I'd demand the official recording be entered into evidence."
  ],
  [
    "I'd talk to him while we play, without turning it into a test.",
    "I'd read him a picture book with lots of hellos.",
    "I'd make him rehearse a formal greeting.",
    "I'd teach him my opening line for business meetings."
  ],
  [
    "I'd use his funny word and gently say the real one too.",
    "I'd ask him to show me what he's talking about.",
    "I'd correct him every time like a tiny spelling bee.",
    "I'd trademark it and launch a toy company."
  ],
  [
    "I'd calmly show him a better way to say it.",
    "I'd change the subject and keep shopping.",
    "I'd explain the history of manners in the middle of the store.",
    "I'd print the phrase on a T-shirt."
  ],
  [
    "I'd give him time and help him find a word or gesture.",
    "I'd offer two things he can point to.",
    "I'd guess what he wants without letting him finish.",
    "I'd ask him to book an appointment with my assistant."
  ],
  [
    "I'd sit with him and listen. No speeches, I promise.",
    "I'd bring him his favorite food and some company.",
    "I'd tell him the complete story of my relationship with Stella.",
    "I'd plan a revenge-themed makeover."
  ],
  [
    "I'd explain that giving someone space is part of caring about them.",
    "I'd suggest putting his phone away for the evening.",
    "I'd write him a farewell letter worthy of a movie.",
    "I'd offer to run his messaging campaign."
  ],
  [
    "I'd remind him that heartbreak feels permanent until it doesn't.",
    "I'd invite him out with his friends.",
    "I'd draw a graph of his future romantic prospects.",
    "I'd reserve a wedding venue to prove him wrong."
  ],
  [
    "I'd let him talk without making the other person the villain.",
    "I'd take him for a walk and get him away from the awkward scene.",
    "I'd analyze every detail of the old relationship.",
    "I'd propose a ridiculous competition with the new partner."
  ],
  [
    "I'd ask whether friendship would actually feel good for him right now.",
    "I'd tell him to take some time before deciding.",
    "I'd make a flowchart with seventeen possible outcomes.",
    "I'd decide for him and call it a strategic move."
  ],
  [
    "I'd walk through the morning with him and listen to his worries.",
    "I'd take him to the entrance and introduce him to his teacher.",
    "I'd give him a graduation speech on day one.",
    "I'd show up in class as his personal publicist."
  ],
  [
    "I'd help him practice asking to join a table.",
    "I'd ask a teacher to help him find friendly classmates.",
    "I'd buy lunch for everyone to make him popular.",
    "I'd install a velvet rope around his lunch table."
  ],
  [
    "I'd help him figure out a routine so it doesn't happen again.",
    "I'd bring the bag if I can.",
    "I'd pack his bag every day until college.",
    "I'd announce a personal school holiday."
  ],
  [
    "I'd ask what was hard and help him make a plan.",
    "I'd remind him that one grade isn't everything.",
    "I'd compare his marks with the entire class.",
    "I'd frame the report card upside down."
  ],
  [
    "I'd help him practice if he asks and cheer him on.",
    "I'd show up early with a camera.",
    "I'd insist on rehearsing the whole play myself.",
    "I'd try to negotiate top billing."
  ],
  [
    "I'd help him hear his friend's side and say what he feels.",
    "I'd tell him to cool off before talking it through.",
    "I'd compose his apology in the style of a great novelist.",
    "I'd declare the beginning of a lifelong rivalry."
  ],
  [
    "I'd tell him it's okay to feel left out and make plans together.",
    "I'd take him somewhere fun for the afternoon.",
    "I'd call every parent to investigate the guest list.",
    "I'd throw a bigger party purely to compete."
  ],
  [
    "I'd practice saying no with him and remind him he can call us.",
    "I'd tell him to talk to a trusted adult if he feels pressured.",
    "I'd ban every friend he has.",
    "I'd tell him to negotiate a better deal."
  ],
  [
    "I'd ask what he's comfortable lending and help him set boundaries.",
    "I'd suggest lending it for a day if he wants to.",
    "I'd insist that he share his entire collection.",
    "I'd draft a toy rental agreement with late fees."
  ],
  [
    "I'd help them say goodbye and find ways to stay in touch.",
    "I'd make a little photo album for them.",
    "I'd promise their friendship will never change.",
    "I'd try to buy the house next door."
  ],
  [
    "I'd watch it with him and tell him the stories behind it.",
    "I'd save a copy so he can watch whenever he likes.",
    "I'd institute mandatory family movie night every week.",
    "I'd sell tickets to the premiere."
  ],
  [
    "I'd encourage him to be honest and respect the answer.",
    "I'd help him find a simple way to say it.",
    "I'd draft a declaration worthy of a romantic epic.",
    "I'd hire a marching band."
  ],
  [
    "I'd reassure him and make the next evening special.",
    "I'd leave a little apology note from the fairy.",
    "I'd invent a complicated fairy scheduling system.",
    "I'd blame the dentist's management team."
  ],
  [
    "I'd let him choose the ending, even if it makes no sense.",
    "I'd offer a couple of ideas if he wants them.",
    "I'd point out every plot hole.",
    "I'd demand the film rights."
  ],
  [
    "I'd arrange gradual practice with a qualified instructor in safe conditions.",
    "I'd review the basics of driving in rain.",
    "I'd give a speech about conquering fear.",
    "I'd buy him an umbrella for the car and call it sorted."
  ],
  [
    "I'd show him how to get someone's attention politely.",
    "I'd gently remind him to wait his turn.",
    "I'd lecture him about conversational etiquette.",
    "I'd hand him a microphone and announce his own show."
  ],
  [
    "I'd reassure him privately and help him get cleaned up.",
    "I'd make sure he has spare clothes next time.",
    "I'd keep bringing it up at dinner.",
    "I'd turn it into an awards-show anecdote."
  ],
  [
    "Say it back and smile.",
    "Grab the camera.",
    "Correct his diction.",
    "Campaign for my name."
  ],
  [
    "Listen. I've been there.",
    "Bring ice cream.",
    "Tell my entire love story.",
    "Call his ex for him."
  ],
  [
    "No big deal. Clean up.",
    "Grab fresh clothes.",
    "Make a progress chart.",
    "Announce it to the room."
  ],
  [
    "One short story together.",
    "Promise one tomorrow.",
    "Negotiate a bedtime treaty.",
    "Start a movie marathon."
  ],
  [
    "Reassure him and say goodbye.",
    "Introduce the teacher.",
    "Deliver a motivational speech.",
    "Declare a school holiday."
  ],
  [
    "Hear the friend out.",
    "Offer to help.",
    "Change the subject.",
    "Keep score of who wins."
  ],
  [
    "Buckle up. No exceptions.",
    "Explain the rule.",
    "Lecture about fines.",
    "Offer a fancy seatbelt cover instead."
  ],
  [
    "Thank him for being honest.",
    "Discuss the consequences.",
    "Give a ten-minute speech.",
    "Make him sign a confession."
  ],
  [
    "Celebrate and reassure him.",
    "Take a photo.",
    "Appraise the tooth.",
    "Call the evening news."
  ],
  [
    "Repeat it gently.",
    "Encourage another try.",
    "Correct him every time.",
    "Turn it into a catchphrase."
  ]
];
if (CHARACTER_ANSWERS.length !== BANK.length) throw new Error("Question bank mismatch");
BANK.forEach((q,i)=>q.splice(2,4,...CHARACTER_ANSWERS[i]));
// Each question offers a neutral option and three character-inspired voices.
const ANSWER_VOICES = BANK.map(()=>['player','robin','ted','barney']);
const VOICE_VARIANTS = {
  0: ['ted','robin','barney','player'],
  2: ['robin','player','ted','barney'],
  6: ['player','robin','ted','barney'],
  8: ['ted','robin','player','barney'],
  12: ['robin','player','ted','barney'],
  15: ['player','robin','ted','barney'],
  20: ['ted','robin','player','barney'],
  22: ['robin','player','ted','barney'],
  26: ['player','ted','robin','barney'],
  32: ['player','robin','ted','barney'],
  35: ['player','robin','ted','barney'],
  40: ['ted','robin','player','barney'],
  41: ['ted','robin','player','barney'],
  42: ['ted','robin','player','barney'],
  49: ['player','robin','ted','barney'],
  55: ['ted','player','robin','barney'],
  57: ['player','barney','ted','robin'],
  63: ['ted','robin','player','barney'],
  68: ['robin','player','ted','barney']
};
// Sometimes Barney has a genuinely good idea, and the others miss the mark.
const MIXED_CHOICES = {
  5: ["I'd give him a straight answer, appropriate for his age.","I'd find a picture book and read it with him.","I'd tell him to ask his science teacher instead.","I'd begin with the complete history of courtship.", ['player','barney','robin','ted']],
  11: ["I'd help him write a note to the tooth fairy. This is a big night, people!","I'd put a little envelope under his pillow.","I'd calculate its value with compound interest.","I'd tell him it's just a tooth and move on.", ['barney','player','ted','robin']],
  19: ["I'd keep things quiet and find out what's bothering him.","I'd put on a ridiculous little puppet show, then tuck him in.","I'd draw up a comprehensive sleep schedule.","I'd tell him lights out, no discussion.", ['player','barney','ted','robin']],
  34: ["I'd back off for a bit and check whether something is bothering him.","I'd take a break and try again later. Even legends need a day off.","I'd create a color-coded training spreadsheet.","I'd set a deadline and expect him to meet it.", ['player','barney','ted','robin']],
  44: ["I'd ask whether friendship would actually feel good for him right now.","I'd tell him to take some time before deciding. No need to force it.","I'd make a flowchart with seventeen possible outcomes.","I'd tell him to cut all contact, no questions asked.", ['player','barney','ted','robin']],
  46: ["I'd help him practice asking to join a table.","I'd ask a teacher to help him find friendly classmates.","I'd buy lunch for everyone to make him popular.","I'd tell him lunch alone builds character.", ['ted','player','barney','robin']],
  49: ["I'd help him practice if he asks and cheer him on.","Front row, camera ready, tiny suit if he wants one.","I'd insist on rehearsing the whole play myself.","I'd tell him school plays aren't worth getting nervous about.", ['player','barney','ted','robin']],
  57: ["I'd reassure him and make the next evening special.","I'd leave a little apology note from the fairy. I've got this.","I'd invent a complicated fairy scheduling system.","I'd tell him the fairy has more important things to do.", ['player','barney','ted','robin']],
  70: ["Celebrate and reassure him.","Take a photo for the family album.","Appraise the tooth.","Tell him it's just a tooth.", ['barney','ted','player','robin']]
};
Object.entries(VOICE_VARIANTS).forEach(([i,voices])=>ANSWER_VOICES[i]=voices);
Object.entries(MIXED_CHOICES).forEach(([i,row])=>{BANK[i].splice(2,4,...row.slice(0,4));ANSWER_VOICES[i]=row[4]});
