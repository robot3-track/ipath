// Reading question bank — ~12 questions per grade level (K–5)
// Grades 1+ have longer, multi-paragraph passages

const readingQuestions = {
  K: [
    { passage: "The cat sat on the mat. The cat is big. The mat is red.", question: "Where did the cat sit?", options: ["On the bed", "On the mat", "On the chair", "On the floor"], correct: 1, domain: "Comprehension" },
    { question: "Which word rhymes with 'cat'?", options: ["Dog", "Hat", "Cup", "Run"], correct: 1, domain: "Phonics" },
    { question: "What sound does the letter 'B' make?", options: ["/d/", "/b/", "/p/", "/g/"], correct: 1, domain: "Phonics" },
    { passage: "Sam has a dog. The dog is brown. Sam and his dog like to play in the park.", question: "What color is Sam's dog?", options: ["White", "Black", "Brown", "Red"], correct: 2, domain: "Comprehension" },
    { question: "Which word begins with the same sound as 'sun'?", options: ["Moon", "Sit", "Tree", "Ball"], correct: 1, domain: "Phonics" },
    { passage: "I like to read books. My favorite book is about animals. I read every day.", question: "What is the speaker's favorite book about?", options: ["Cars", "Animals", "Space", "Food"], correct: 1, domain: "Comprehension" },
    { question: "Which word rhymes with 'dog'?", options: ["Cat", "Log", "Hen", "Sun"], correct: 1, domain: "Phonics" },
    { question: "What letter does 'apple' start with?", options: ["E", "A", "O", "I"], correct: 1, domain: "Phonics" },
    { passage: "The sun is yellow. The sky is blue. The grass is green.", question: "What color is the sky?", options: ["Yellow", "Green", "Blue", "Red"], correct: 2, domain: "Comprehension" },
    { passage: "Max has a red ball. He kicks it to his friend. His friend kicks it back.", question: "What do Max and his friend do with the ball?", options: ["Throw it", "Kick it back and forth", "Hide it", "Bounce it"], correct: 1, domain: "Comprehension" },
    { question: "Which word has the /m/ sound at the beginning?", options: ["Bat", "Cup", "Milk", "Frog"], correct: 2, domain: "Phonics" },
    { question: "Which picture would a word starting with /s/ show?", options: ["Bear", "Snake", "Tiger", "Dog"], correct: 1, domain: "Phonics" },
  ],

  1: [
    {
      passage: "Tom walked to the store with his mom. Inside the store, there were bright lights and lots of food on the shelves. Tom's mom put milk and bread in the cart. Tom wanted to pick out his favorite cereal, but his mom said they already had some at home. On the way back, Tom carried the bag and felt proud to help.",
      question: "What did Tom's mom buy at the store?",
      options: ["Eggs and cheese", "Milk and bread", "Apples and cereal", "Cookies and cake"],
      correct: 1, domain: "Comprehension"
    },
    { question: "What is the opposite of 'hot'?", options: ["Warm", "Cold", "Big", "Fast"], correct: 1, domain: "Vocabulary" },
    {
      passage: "A little frog lived near a blue pond. Every morning he would jump off his lily pad and splash into the cool water. The other animals watched and laughed. One day it rained very hard. The pond flooded, but the frog swam safely to dry land. The other animals were amazed at how well he could swim.",
      question: "How did the frog feel after splashing into the water each morning?",
      options: ["Scared", "Sad", "Happy", "Angry"],
      correct: 2, domain: "Comprehension"
    },
    { question: "Which word has the long 'a' sound?", options: ["Cat", "Cake", "Cup", "Cut"], correct: 1, domain: "Phonics" },
    {
      passage: "Many birds build nests in the spring. They look for twigs, leaves, grass, and even mud. The mother bird lays her eggs in the nest. Both parents take turns keeping the eggs warm. When the eggs hatch, the baby birds are very small and hungry. The parents fly back and forth bringing worms and bugs to feed them.",
      question: "What do the parent birds bring to feed their babies?",
      options: ["Seeds and berries", "Bread and crackers", "Worms and bugs", "Leaves and grass"],
      correct: 2, domain: "Comprehension"
    },
    { question: "Which sentence uses correct punctuation?", options: ["the dog ran fast", "The dog ran fast.", "the dog ran fast.", "The dog ran fast"], correct: 1, domain: "Grammar" },
    {
      passage: "Lily had a small garden in her backyard. She planted tomato seeds in the spring and watered them every day. By summer, little green tomatoes appeared on the vine. Lily was so excited! She told her dad, and together they picked the biggest, reddest tomato and sliced it for dinner.",
      question: "When did Lily plant her tomato seeds?",
      options: ["In the fall", "In the winter", "In the spring", "In the summer"],
      correct: 2, domain: "Comprehension"
    },
    { question: "Which word is a noun?", options: ["Run", "Fast", "Apple", "Happy"], correct: 2, domain: "Grammar" },
    {
      passage: "It rained all day on Saturday. Ben looked out the window and watched the raindrops run down the glass. He thought about going to the park, but the ground was too muddy. Instead, he grabbed a book from his shelf and curled up on the couch. He read for two whole hours and finished the whole story.",
      question: "Why did Ben stay inside?",
      options: ["He was sick", "It was raining", "He was tired", "His mom said so"],
      correct: 1, domain: "Comprehension"
    },
    { question: "Which word has a silent 'e' that makes the vowel say its name?", options: ["Cat", "Kit", "Kite", "Bit"], correct: 2, domain: "Phonics" },
    { question: "Which sentence is a question?", options: ["The cat is soft.", "I like pizza.", "What is your name?", "She runs fast."], correct: 2, domain: "Grammar" },
    { question: "What does 'big' mean?", options: ["Small", "Large", "Fast", "Cold"], correct: 1, domain: "Vocabulary" },
  ],

  2: [
    {
      passage: "Maria loved to garden. Every spring she dug up a small patch of dirt in the backyard and planted seeds. She chose tomatoes, carrots, and sunflowers. She watered the garden each morning before school. Two weeks after planting, she spotted tiny green sprouts poking through the soil. She ran inside to tell her mother, who smiled and said, 'Your hard work is paying off!'",
      question: "How long did it take before sprouts appeared?",
      options: ["One day", "One week", "Two weeks", "One month"],
      correct: 2, domain: "Comprehension"
    },
    { question: "What does the word 'enormous' mean?", options: ["Very small", "Very large", "Very fast", "Very quiet"], correct: 1, domain: "Vocabulary" },
    {
      passage: "The storm arrived quickly. The wind howled and bent the tall trees sideways. Leaves tore off branches and swirled through the air like tiny helicopters. People hurried inside, holding onto their hats and coats. Dogs barked and cats hid under beds. By evening the storm passed, leaving puddles on every sidewalk and a fresh, clean smell in the air.",
      question: "What is the main idea of this passage?",
      options: ["People enjoy windy days", "A powerful storm hit the town", "Animals are afraid of all weather", "The wind blew leaves off trees"],
      correct: 1, domain: "Comprehension"
    },
    {
      passage: "Jake had always wanted a puppy more than anything else in the world. His parents told him a dog was a big responsibility. Jake said he understood and promised to walk and feed it himself. He saved every dollar of his allowance for months, cutting lawns to earn extra money. Finally, he had enough. His mom drove him to the animal shelter, and he chose a wiggly little brown puppy with floppy ears.",
      question: "What can you conclude about Jake?",
      options: ["He is lazy", "He is patient and determined", "He doesn't like animals", "He has a lot of money"],
      correct: 1, domain: "Comprehension"
    },
    { question: "Which word is a synonym for 'happy'?", options: ["Sad", "Angry", "Joyful", "Tired"], correct: 2, domain: "Vocabulary" },
    { question: "Which is a compound word?", options: ["Running", "Butterfly", "Teacher", "Quickly"], correct: 1, domain: "Vocabulary" },
    {
      passage: "Ana loved to bake. Every weekend she put on her apron and got to work in the kitchen. Her favorite recipe was chocolate chip cookies with walnuts. She carefully measured the flour and sugar, then mixed in butter and eggs. The smell of warm cookies filled the whole house. Her little brother always waited near the oven, hoping to get the first one.",
      question: "What does Ana add to her favorite cookie recipe?",
      options: ["Raisins and sugar", "Frosting and sprinkles", "Chocolate chips and walnuts", "Vanilla and oats"],
      correct: 2, domain: "Comprehension"
    },
    {
      passage: "Penguins are fascinating birds. Unlike most birds, they cannot fly. Instead, their wings work like flippers, making them excellent swimmers. They live in cold places, mostly near Antarctica. Penguins waddle on land but glide gracefully through the water. They eat fish, squid, and krill. Emperor penguins, the largest kind, can hold their breath underwater for over 20 minutes.",
      question: "What do penguins eat?",
      options: ["Grass and leaves", "Fish, squid, and krill", "Berries and nuts", "Insects and worms"],
      correct: 1, domain: "Comprehension"
    },
    { question: "What does 'ancient' mean?", options: ["New", "Very old", "Broken", "Far away"], correct: 1, domain: "Vocabulary" },
    { question: "Which word is an antonym for 'fast'?", options: ["Quick", "Slow", "Strong", "Brave"], correct: 1, domain: "Vocabulary" },
    { question: "Which word ends with a silent letter?", options: ["Cat", "Run", "Knife", "Desk"], correct: 2, domain: "Phonics" },
    { question: "Which sentence is a statement?", options: ["Run to the door!", "Is it raining?", "The sky is blue.", "Please sit down."], correct: 2, domain: "Grammar" },
  ],

  3: [
    {
      passage: "The Invisible Man is a science-fiction novel written by H. G. Wells. The story follows a scientist who discovers how to make himself invisible. At first, he thinks being invisible will give him great power. But he quickly realizes it causes more problems than it solves. He cannot eat in public, he gets cold easily, and people are frightened of him. He travels to a small village, wrapping himself in bandages, a coat, and dark glasses to appear like a normal person. As the story continues, his behavior becomes more desperate and dangerous.",
      question: 'What is the meaning of "fancied" in: "The shadows, she fancied, had tricked her"?',
      options: ["Said", "Hoped", "Desired", "Thought"],
      correct: 3, domain: "Vocabulary"
    },
    {
      passage: "The water cycle is one of Earth's most important natural processes. Water from oceans, lakes, and rivers evaporates into the air as water vapor when the sun heats it up. As the vapor rises into the cooler atmosphere, it condenses and forms clouds. When the clouds become heavy enough, the water falls back to Earth as rain or snow. This is called precipitation. The water then flows into streams and rivers, soaks into the ground, or collects in lakes — and the cycle begins again.",
      question: "What happens after water forms clouds?",
      options: ["It evaporates", "Precipitation falls", "It flows into rivers", "It disappears"],
      correct: 1, domain: "Comprehension"
    },
    { question: "What is the purpose of a table of contents in a book?", options: ["To tell the ending", "To show where chapters begin", "To list new words", "To show pictures"], correct: 1, domain: "Text Features" },
    {
      passage: "Sarah used to love school, but lately something had changed. She shuffled slowly down the sidewalk each morning, eyes on the ground. When her best friend Rosa called to her across the street, Sarah barely waved. At lunch, she sat alone at the corner of the table, pushing food around her plate. Rosa finally walked over and asked softly, 'Hey, is everything okay?' Sarah just shrugged and looked away.",
      question: "How is Sarah most likely feeling?",
      options: ["Excited", "Happy", "Sad or upset", "Surprised"],
      correct: 2, domain: "Comprehension"
    },
    { question: "Which word has a prefix that means 'not'?", options: ["Replay", "Unhappy", "Preview", "Helpful"], correct: 1, domain: "Vocabulary" },
    {
      passage: "Dolphins are among the most intelligent animals on Earth. They are warm-blooded mammals, not fish, and breathe air through a blowhole on the top of their heads. Dolphins live in groups called pods and communicate using a complex system of clicks and whistles. Scientists believe each dolphin has its own unique whistle — like a name. Dolphins are known to help injured members of their pod and have even been seen helping humans in distress at sea.",
      question: "What type of text is this?",
      options: ["Fiction", "Poetry", "Informational", "Fantasy"],
      correct: 2, domain: "Text Features"
    },
    {
      passage: "Every autumn, millions of monarch butterflies leave Canada and the northern United States and travel more than 3,000 miles to the forests of central Mexico. Scientists have been studying this migration for decades. What is remarkable is that the butterflies that make the journey south have never been to Mexico before — they are the great-grandchildren of the butterflies that traveled north the previous spring. Yet somehow, they find the same forests, even the same trees.",
      question: "What is most remarkable about monarch butterfly migration?",
      options: ["They travel in summer", "They have never been to their destination before", "They are orange", "They eat plants along the way"],
      correct: 1, domain: "Comprehension"
    },
    { question: "What does the suffix '-ful' mean in 'helpful'?", options: ["Without", "Full of", "Again", "Before"], correct: 1, domain: "Vocabulary" },
    { question: "Which sentence uses the word 'their' correctly?", options: ["Their going to the park.", "The students forgot their homework.", "I left my book over their.", "Their is a dog outside."], correct: 1, domain: "Grammar" },
    {
      passage: "In autumn, trees put on a spectacular show of color before losing their leaves. This happens because of changes in light and temperature. As days grow shorter and cooler, trees stop producing chlorophyll, the green pigment that powers photosynthesis. Without chlorophyll, the greens fade away, revealing hidden yellows and oranges that were always present in the leaves. Some trees also produce red pigments as they break down the sugars trapped in their leaves.",
      question: "Why do leaves change color in autumn?",
      options: ["They get painted by the wind", "Trees stop making chlorophyll", "They absorb more sunlight", "The temperature freezes them"],
      correct: 1, domain: "Comprehension"
    },
    { question: "Which is the best definition of 'predict'?", options: ["To look back", "To guess what will happen next", "To describe something", "To explain a cause"], correct: 1, domain: "Vocabulary" },
    { question: "An index in a book helps you:", options: ["Find the author's name", "See the chapters", "Find where a topic appears", "Read a summary"], correct: 2, domain: "Text Features" },
  ],

  4: [
    {
      passage: "The Great Pyramids of Giza are one of the most impressive engineering achievements in human history. Built more than 4,500 years ago as tombs for ancient Egyptian pharaohs, the pyramids were constructed without modern machines. Workers used ramps, sledges, and ropes to move enormous limestone blocks, some weighing up to 80 tons. The Great Pyramid stood as the tallest man-made structure in the world for nearly 4,000 years. The outer surface was originally covered in polished white limestone, which reflected sunlight and made it gleam like a jewel in the desert.",
      question: "What was the original purpose of the pyramids?",
      options: ["Temples for worship", "Tombs for pharaohs", "Homes for workers", "Storage for grain"],
      correct: 1, domain: "Comprehension"
    },
    { question: "What does the idiom 'break a leg' mean?", options: ["Get injured", "Good luck", "Run fast", "Be careful"], correct: 1, domain: "Vocabulary" },
    {
      passage: "The town of Millbrook had been debating for months. The city council had proposed building a new park on a vacant lot downtown. Supporters said the park would give children a safe place to play and bring the community together. Opponents worried about the cost, arguing that the money would raise property taxes. After several heated meetings, the council agreed on a compromise: a smaller park funded partly by donations and partly by a small grant from the state.",
      question: "What is the author's point of view in this passage?",
      options: ["In favor of the park", "Against the park", "Neutral, presenting both sides", "Ignoring the issue"],
      correct: 2, domain: "Comprehension"
    },
    {
      passage: "The night sky crackled with electricity. Thunder rumbled like boulders rolling across the heavens. Lightning split the clouds like jagged glass, illuminating the tree line in sharp white flashes. The trees danced wildly in the howling wind, their branches thrashing as if in pain. Somewhere in the distance, a dog howled. Then, as suddenly as it had started, the storm went silent, leaving only the sound of rain tapping softly on the roof.",
      question: 'What literary device is used in "Lightning split the clouds like jagged glass"?',
      options: ["Metaphor", "Simile", "Personification", "Alliteration"],
      correct: 1, domain: "Vocabulary"
    },
    { question: "Which sentence contains a dependent clause?", options: ["The dog barked loudly.", "When the bell rang, students left.", "She ran to the store.", "The car is red and fast."], correct: 1, domain: "Grammar" },
    {
      passage: "Recycling is one of the easiest ways individuals can help the environment. When materials like paper, glass, and plastic are recycled instead of thrown away, they take up less space in landfills. Recycling also uses less energy than making new products from raw materials. For example, recycling aluminum cans uses 95% less energy than producing new ones. Additionally, recycling helps preserve natural resources like forests, water, and minerals that would otherwise be extracted to make new products.",
      question: "What is the main idea of this passage?",
      options: ["Landfills are bad", "Recycling has many environmental benefits", "Trees need to be saved", "Energy is expensive"],
      correct: 1, domain: "Comprehension"
    },
    { question: "What does the word 'persevere' mean?", options: ["To give up quickly", "To keep trying despite difficulty", "To move very fast", "To be very smart"], correct: 1, domain: "Vocabulary" },
    {
      passage: "Thomas Edison is best known for inventing the light bulb, but few people know how many times he failed before succeeding. By some accounts, he made over 1,000 unsuccessful attempts. When a reporter asked how it felt to fail so many times, Edison famously replied that he hadn't failed — he had successfully discovered a thousand ways that would not work. This mindset kept him going until he found the right combination of materials to make a long-lasting bulb.",
      question: "What does this story suggest about Edison's attitude toward failure?",
      options: ["He was embarrassed by it", "He found it funny", "He saw it as a step toward success", "He gave up and started over"],
      correct: 2, domain: "Comprehension"
    },
    {
      passage: "Honeybees are remarkable communicators. When a worker bee finds a good source of nectar, she returns to the hive and performs what scientists call the 'waggle dance.' She moves in a figure-eight pattern, waggling her abdomen to indicate the direction of the flowers relative to the sun, and the length of the dance indicates how far away they are. Other bees watch closely and can decode the message to fly directly to the flowers.",
      question: "How do honeybees tell each other where flowers are?",
      options: ["By making sounds", "Through a waggle dance", "By flying in circles", "By leaving scent trails"],
      correct: 1, domain: "Comprehension"
    },
    { question: "Which sentence uses a semicolon correctly?", options: ["I like cats, but I have a dog.", "She ran fast; she won the race.", "We went to the store and; bought milk.", "The book; was very long."], correct: 1, domain: "Grammar" },
    { question: "A biography is a book about:", options: ["Imaginary characters", "A real person's life written by someone else", "Made-up adventures", "Poetry and rhymes"], correct: 1, domain: "Text Features" },
    { question: "What does the word 'abundant' mean?", options: ["Very rare", "Very old", "Present in large amounts", "Very small"], correct: 2, domain: "Vocabulary" },
  ],

  5: [
    {
      passage: "The Industrial Revolution, which swept through Britain in the late 1700s and spread to other nations during the 1800s, fundamentally changed the way people lived and worked. Before this period, most people farmed or worked in small shops. The invention of steam-powered machines made it possible to produce goods quickly in large factories. Cities grew rapidly as workers left the countryside to seek factory jobs. While the Industrial Revolution created new wealth and technological progress, it also produced terrible living conditions for factory workers, who often labored 14-hour days in dangerous environments. Child labor was widespread, with children as young as five working in mines and mills.",
      question: "According to the passage, what is one negative effect of the Industrial Revolution?",
      options: ["Economic growth", "Technological advancement", "Children working in dangerous conditions", "More farms"],
      correct: 2, domain: "Comprehension"
    },
    { question: "What does the root word 'bene' mean in words like 'benefit' and 'benevolent'?", options: ["Bad", "Good", "Large", "Small"], correct: 1, domain: "Vocabulary" },
    {
      passage: "The school board meeting was tense. Dr. Martinez, the district's health coordinator, stood up and presented her research. She argued that students who had longer recess periods showed improved concentration, better grades, and fewer behavioral problems. She cited studies from Finland, where students have 15 minutes of outdoor play for every 45 minutes of instruction. Principal Johnson listened carefully before responding. He pointed out that with state standardized tests requiring more academic time, cutting instruction to add recess would be a difficult sell to parents and the school board.",
      question: "Which statement best describes the structure of this passage?",
      options: ["Cause and effect", "Problem and solution", "Compare and contrast / opposing viewpoints", "Chronological order"],
      correct: 2, domain: "Text Features"
    },
    {
      passage: "The old Hargrove house stood at the very end of Elm Lane, set back from the road behind a rusted iron gate. Its windows were like hollow eyes, dark and vacant, staring out at anyone who dared approach. Vines crept up the stone walls like grasping fingers. The paint had long since peeled away, leaving the wood gray and cracked. Neighbors said no one had lived there in thirty years. Yet on certain moonless nights, a pale light would flicker in the topmost window — there for a moment, then gone.",
      question: "What mood does the author create in this passage?",
      options: ["Cheerful and welcoming", "Mysterious and eerie", "Sad and lonely", "Exciting and adventurous"],
      correct: 1, domain: "Comprehension"
    },
    { question: "Which sentence uses 'their,' 'there,' and 'they're' correctly?", options: ["Their going to there house over they're.", "They're going to their house over there.", "There going to they're house over their.", "They're going to there house over their."], correct: 1, domain: "Grammar" },
    {
      passage: "Over the past century, the average temperature of Earth's surface has risen by about 1.2 degrees Celsius. While this may seem small, the effects are significant. Arctic sea ice is melting at record rates, and glaciers on every continent are retreating. Scientists warn that if greenhouse gas emissions continue at current levels, global average temperatures could rise by 3 to 5 degrees Celsius by the end of this century. Such a rise would cause widespread coastal flooding, more frequent and intense storms, and major disruptions to agriculture and food supply.",
      question: "What inference can be made from this passage?",
      options: ["Climate change is not a real problem", "Glaciers will grow larger soon", "Many people in coastal areas may face serious risks", "Sea levels are currently dropping"],
      correct: 2, domain: "Comprehension"
    },
    { question: "What does the Latin root 'port' mean in words like 'transport' and 'portable'?", options: ["To write", "To carry", "To build", "To see"], correct: 1, domain: "Vocabulary" },
    {
      passage: "In O. Henry's short story 'The Gift of the Magi,' a young couple, Jim and Della, are very poor but deeply in love. Della has long, beautiful hair, and Jim has a treasured pocket watch passed down from his grandfather. As Christmas approaches, each secretly sells their most prized possession to buy a gift for the other. Della sells her hair to buy Jim a chain for his watch. Jim sells his watch to buy Della combs for her hair. On Christmas, they discover their gifts are now useless — yet the story ends with the narrator calling them the wisest of all gift-givers, because they gave the greatest thing they had: themselves.",
      question: "What theme is expressed in this story?",
      options: ["Money is the most important thing", "True love involves sacrifice", "Gifts should always be practical", "Never sell your belongings"],
      correct: 1, domain: "Comprehension"
    },
    { question: "Which sentence uses a colon correctly?", options: ["I need: to go to the store.", "She brought the following: bread, milk, and eggs.", "He ran: very fast yesterday.", "The movie was: really great."], correct: 1, domain: "Grammar" },
    { question: "An author's 'voice' in a text refers to:", options: ["How loud the text is read", "The author's distinct style and personality in writing", "The narrator's name", "The genre of the book"], correct: 1, domain: "Text Features" },
    {
      passage: "The Great Depression began in 1929 when the U.S. stock market crashed, wiping out the savings of millions of Americans. Banks closed, businesses failed, and by 1933, nearly one in four workers was unemployed. Families stood in long lines for bread and soup. When Franklin D. Roosevelt became president in 1933, he launched a series of government programs called the New Deal. These programs created jobs, provided financial relief, and reformed the banking system. While the New Deal did not fully end the Depression, it gave many Americans hope and helped stabilize the economy.",
      question: "What was the purpose of the New Deal?",
      options: ["To start World War II", "To provide relief, create jobs, and reform the economy", "To reduce the size of government", "To raise taxes on the wealthy"],
      correct: 1, domain: "Comprehension"
    },
    { question: "What is the connotation of 'slender' compared to 'skinny'?", options: ["Slender is more negative", "They have the same connotation", "Slender is more positive/elegant", "Skinny is more positive"], correct: 2, domain: "Vocabulary" },
  ],
};

export default readingQuestions;