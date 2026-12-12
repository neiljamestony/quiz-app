import { QuestionsInterface, CategoryInterface } from "../../interface/redux";
import { PawPrint, Landmark, FlaskConical, Map, Telescope, BookOpen, Music2, Utensils } from "lucide-react";
export const questionsArr: QuestionsInterface[] = [
  {
    question: `Which author wrote 'Coraline'?`,
    answer: "Neil Gaiman",
    options: [
      "Neil Gaiman",
      "Stephen King",
      "H. P. Lovecraft",
      "Douglas Adams",
    ],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `What is the nickname of the English football team Preston North End?`,
    answer: "The Lilywhites",
    options: ["The Lilywhites", "The Blades", "The Blues", "Douglas Adams"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `Which pasta's name means 'to hollow'?`,
    answer: "Cavatelli",
    options: ["Rotelle", "Cavatelli", "Vermicelli", "Pappardelle"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `Which president signed the Civil Rights Act of 1964??`,
    answer: "Lyndon B. Johnson",
    options: [
      "John F. Kennedy",
      "Lyndon B. Johnson",
      "Richard Nixon",
      "Jimmy Carter",
    ],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `Which of these countries borders Andorra?`,
    answer: "France",
    options: ["France", "Monaco", "Switzerland", "Luxembourg"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `Which of these brands has a eagle on its logo?`,
    answer: "Giorgio Armani",
    options: ["Giorgio Armani", "Lacoste", "Tripadvisor", "Bacardi"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `Which US state is divided into two parts by a large lake?`,
    answer: "Michigan",
    options: ["Michigan", "Ohio", "Minnesota", "Wisconsin"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `What pastry is used to make profittaroles?`,
    answer: "Choux",
    options: ["Filo", "Puff", "Choux", "Flaky"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `What is Felinology the study of?`,
    answer: "cats",
    options: ["oceans", "cats", "the lymph system and glands", "angels"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `Which of these brands has a bull on its logo?`,
    answer: "Lamborghini",
    options: ["Lamborghini", "Linux", "Hermès", "Tripadvisor"],
    status: "pending",
    isCorrect: false,
  },
];

export const Animals: QuestionsInterface[] = [
  {
    question: `What is the largest land animal?`,
    answer: "Elephant",
    options: ["Elephant", "Giraffe", "Hippopotamus", "Rhinoceros"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `What is the fastest land animal?`,
    answer: "Cheetah",
    options: ["Cheetah", "Lion", "Gazelle", "Zebra"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `What is the smallest mammal in the world?`,
    answer: "Bat",
    options: ["Bat", "Mouse", "Shrew", "Hamster"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `What is the most venomous snake in the world?`,
    answer: "Inland taipan",
    options: ["Inland taipan", "Black mamba", "King cobra", "Rattlesnake"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `What is the only mammal capable of sustained flight?`,
    answer: "Bat",
    options: ["Bat", "Flying squirrel", "Pterodactyl", "Gliding possum"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `What animal is known as the 'king of the jungle'?`,
    answer: "Lion",
    options: ["Lion", "Tiger", "Elephant", "Gorilla"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `What is the only continent without native reptiles or snakes?`,
    answer: "Antarctica",
    options: ["Antarctica", "Australia", "South America", "Africa"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `What is the largest species of shark?`,
    answer: "Whale shark",
    options: [
      "Whale shark",
      "Great white shark",
      "Tiger shark",
      "Hammerhead shark",
    ],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `What is the largest bird in the world?`,
    answer: "Ostrich",
    options: ["Ostrich", "Eagle", "Albatross", "Condor"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `What is the fastest water animal?`,
    answer: "Sailfish",
    options: ["Sailfish", "Killer whale", "Dolphin", "Swordfish"],
    status: "pending",
    isCorrect: false,
  },
];

export const PhilippineHistory: QuestionsInterface[] = [
  {
    question: `In which year was Martial Law declared in the Philippines?`,
    answer: "1972",
    options: ["1972", "1965", "1986", "2016"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `How old was Jose Rizal when he was executed?`,
    answer: "36",
    options: ["45", "50", "36", "28"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `Which of these isn’t a written work of Jose Rizal?`,
    answer: "Aves De Rapina",
    options: [
      "Aves De Rapina",
      "Mi Ultimo Adios",
      "El Filibusterismo",
      "Noli Me Tangere",
    ],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `In what year did the Philippine Revolution against Spain begin?`,
    answer: "1896",
    options: ["1896", "1901", "1890", "1861"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `Which of these wasn’t a President of the Philippines?`,
    answer: "Jose Abad Santos",
    options: [
      "Jose Abad Santos",
      "Carlos P Garcia",
      "Elpidio Quirino",
      "Manuel Roxas",
    ],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `In which year did Magellan discover the Philippines?`,
    answer: "1521",
    options: ["1521", "1571", "1600", "1611"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `On what date was Philippine Independence proclaimed?`,
    answer: "June 12, 1898",
    options: [
      "June 26, 1898",
      "June 12, 1898",
      "June 12, 1901",
      "July 4, 1898",
    ],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `What is the name of the script widely used in Luzon before the adaptation of the Latin Alphabet?`,
    answer: "Baybayin",
    options: ["Baybayin", "Cuneiform", "Tangut", "Nandinagari"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `In which year were the Gomburza priests executed?`,
    answer: "1872",
    options: ["1872", "1898", "1896", "1862"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: `Which of these Filipino historical figures didn’t start a rebellion against Spain?`,
    answer: "Kapitan Tiago",
    options: [
      "Kapitan Tiago",
      "Diego Silang",
      "Francisco Dagohoy",
      "Andres Malong",
    ],
    status: "pending",
    isCorrect: false,
  },
];

export const Science: QuestionsInterface[] = [
  {
    question: "What is the smallest bone in the human body?",
    answer: "Stapes",
    options: ["Stapes", "Femur", "Tibia", "Humerus"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: "What is the function of the pancreas?",
    answer: "Produces insulin",
    options: [
      "Produces insulin",
      "Digests food",
      "Pumps blood",
      "Cleanses blood",
    ],
    status: "pending",
    isCorrect: false,
  },
  {
    question: "What is the largest organ in the human body?",
    answer: "Skin",
    options: ["Brain", "Skin", "Liver", "Lungs"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: "What is the function of the cerebellum?",
    answer: "Controls movement",
    options: [
      "Controls movement",
      "Regulates body temperature",
      "Controls thirst",
      "Regulates sleep",
    ],
    status: "pending",
    isCorrect: false,
  },
  {
    question: "What is the normal resting heart rate for adults?",
    answer: "60-80 bpm",
    options: ["60-80 bpm", "100-120 bpm", "140-160 bpm", "180-200 bpm"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: "What is the function of the lymphatic system?",
    answer: "Fights infection",
    options: [
      "Fights infection",
      "Transports oxygen",
      "Filters blood",
      "Digests food",
    ],
    status: "pending",
    isCorrect: false,
  },
  {
    question:
      "What is the name of the muscle that separates the chest and abdominal cavity?",
    answer: "Diaphragm",
    options: ["Biceps", "Rectus abdominis", "Latissimus dorsi", "Diaphragm"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: "What is the function of the thyroid gland?",
    answer: "Regulates metabolism",
    options: [
      "Regulates metabolism",
      "Produces insulin",
      "Controls hunger",
      "Regulates sleep",
    ],
    status: "pending",
    isCorrect: false,
  },
  {
    question: "What is the name of the tube that carries air to the lungs?",
    answer: "Trachea",
    options: ["Bronchi", "Trachea", "Esophagus", "Pharynx"],
    status: "pending",
    isCorrect: false,
  },
  {
    question: "What is the name of the pigment that gives skin its color?",
    answer: "Melanin",
    options: ["Melatonin", "Melanin", "Serotonin", "Endorphins"],
    status: "pending",
    isCorrect: false,
  },
];

const Geography: QuestionsInterface[] = [
  { question: "What is the capital of Japan?", answer: "Tokyo", options: ["Tokyo", "Kyoto", "Osaka", "Sapporo"], status: "pending", isCorrect: false },
  { question: "Which is the largest ocean on Earth?", answer: "Pacific Ocean", options: ["Pacific Ocean", "Atlantic Ocean", "Indian Ocean", "Arctic Ocean"], status: "pending", isCorrect: false },
  { question: "Which country is home to the city of Marrakech?", answer: "Morocco", options: ["Morocco", "Egypt", "Turkey", "Tunisia"], status: "pending", isCorrect: false },
  { question: "What is the longest river in South America?", answer: "Amazon River", options: ["Amazon River", "Orinoco River", "Paraná River", "São Francisco River"], status: "pending", isCorrect: false },
  { question: "Which continent is the Sahara Desert in?", answer: "Africa", options: ["Africa", "Asia", "South America", "Australia"], status: "pending", isCorrect: false },
  { question: "What is the capital of Canada?", answer: "Ottawa", options: ["Ottawa", "Toronto", "Vancouver", "Montreal"], status: "pending", isCorrect: false },
  { question: "Mount Fuji is located in which country?", answer: "Japan", options: ["Japan", "China", "South Korea", "Thailand"], status: "pending", isCorrect: false },
  { question: "Which European country is shaped like a boot?", answer: "Italy", options: ["Italy", "Greece", "Portugal", "Croatia"], status: "pending", isCorrect: false },
  { question: "What is the smallest independent country by area?", answer: "Vatican City", options: ["Vatican City", "Monaco", "San Marino", "Liechtenstein"], status: "pending", isCorrect: false },
  { question: "Which US state is known as the Aloha State?", answer: "Hawaii", options: ["Hawaii", "Alaska", "Florida", "California"], status: "pending", isCorrect: false },
];

const Space: QuestionsInterface[] = [
  { question: "Which planet is known as the Red Planet?", answer: "Mars", options: ["Mars", "Venus", "Mercury", "Jupiter"], status: "pending", isCorrect: false },
  { question: "What is the largest planet in our solar system?", answer: "Jupiter", options: ["Jupiter", "Saturn", "Neptune", "Earth"], status: "pending", isCorrect: false },
  { question: "Which star is at the center of our solar system?", answer: "The Sun", options: ["The Sun", "Sirius", "Polaris", "Proxima Centauri"], status: "pending", isCorrect: false },
  { question: "What is Earth's natural satellite?", answer: "The Moon", options: ["The Moon", "Phobos", "Titan", "Europa"], status: "pending", isCorrect: false },
  { question: "Which planet has the most prominent ring system?", answer: "Saturn", options: ["Saturn", "Mars", "Earth", "Mercury"], status: "pending", isCorrect: false },
  { question: "What force keeps planets in orbit around the Sun?", answer: "Gravity", options: ["Gravity", "Magnetism", "Friction", "Electricity"], status: "pending", isCorrect: false },
  { question: "Which planet is famous for its Great Red Spot?", answer: "Jupiter", options: ["Jupiter", "Neptune", "Venus", "Uranus"], status: "pending", isCorrect: false },
  { question: "What is the name of our galaxy?", answer: "The Milky Way", options: ["The Milky Way", "Andromeda", "Whirlpool", "Sombrero"], status: "pending", isCorrect: false },
  { question: "Which planet is closest to the Sun?", answer: "Mercury", options: ["Mercury", "Venus", "Earth", "Mars"], status: "pending", isCorrect: false },
  { question: "What do astronauts wear to protect themselves in space?", answer: "A spacesuit", options: ["A spacesuit", "A diving suit", "A flight suit", "A lab coat"], status: "pending", isCorrect: false },
];

const Literature: QuestionsInterface[] = [
  { question: "Who wrote the Harry Potter series?", answer: "J. K. Rowling", options: ["J. K. Rowling", "C. S. Lewis", "Suzanne Collins", "Roald Dahl"], status: "pending", isCorrect: false },
  { question: "Who created the fictional detective Sherlock Holmes?", answer: "Arthur Conan Doyle", options: ["Arthur Conan Doyle", "Agatha Christie", "Charles Dickens", "Edgar Allan Poe"], status: "pending", isCorrect: false },
  { question: "Who wrote the play Romeo and Juliet?", answer: "William Shakespeare", options: ["William Shakespeare", "Oscar Wilde", "Jane Austen", "George Orwell"], status: "pending", isCorrect: false },
  { question: "What is the name of the whale in Moby-Dick?", answer: "Moby Dick", options: ["Moby Dick", "Bluebell", "White Fang", "Nautilus"], status: "pending", isCorrect: false },
  { question: "Who wrote The Hobbit?", answer: "J. R. R. Tolkien", options: ["J. R. R. Tolkien", "C. S. Lewis", "J. K. Rowling", "Philip Pullman"], status: "pending", isCorrect: false },
  { question: "In which novel would you find the character Atticus Finch?", answer: "To Kill a Mockingbird", options: ["To Kill a Mockingbird", "The Great Gatsby", "Of Mice and Men", "Little Women"], status: "pending", isCorrect: false },
  { question: "Who wrote Pride and Prejudice?", answer: "Jane Austen", options: ["Jane Austen", "Emily Brontë", "Mary Shelley", "Virginia Woolf"], status: "pending", isCorrect: false },
  { question: "What is the name of the boy who never grows up in J. M. Barrie's story?", answer: "Peter Pan", options: ["Peter Pan", "Tom Sawyer", "Oliver Twist", "Wendy Darling"], status: "pending", isCorrect: false },
  { question: "Who wrote the dystopian novel 1984?", answer: "George Orwell", options: ["George Orwell", "Aldous Huxley", "Ray Bradbury", "H. G. Wells"], status: "pending", isCorrect: false },
  { question: "Which author created the land of Narnia?", answer: "C. S. Lewis", options: ["C. S. Lewis", "J. R. R. Tolkien", "Lewis Carroll", "Roald Dahl"], status: "pending", isCorrect: false },
];

const Music: QuestionsInterface[] = [
  { question: "How many strings does a standard violin have?", answer: "Four", options: ["Four", "Three", "Five", "Six"], status: "pending", isCorrect: false },
  { question: "Which instrument has 88 keys on a standard model?", answer: "Piano", options: ["Piano", "Harp", "Accordion", "Organ"], status: "pending", isCorrect: false },
  { question: "Which family of instruments does the trumpet belong to?", answer: "Brass", options: ["Brass", "Woodwind", "String", "Percussion"], status: "pending", isCorrect: false },
  { question: "How many beats does a whole note usually receive in 4/4 time?", answer: "Four", options: ["Four", "Two", "One", "Eight"], status: "pending", isCorrect: false },
  { question: "Which composer wrote the Moonlight Sonata?", answer: "Ludwig van Beethoven", options: ["Ludwig van Beethoven", "Wolfgang Amadeus Mozart", "Johann Sebastian Bach", "Frédéric Chopin"], status: "pending", isCorrect: false },
  { question: "What is the lowest standard male singing voice?", answer: "Bass", options: ["Bass", "Tenor", "Baritone", "Alto"], status: "pending", isCorrect: false },
  { question: "Which instrument is played with a bow?", answer: "Cello", options: ["Cello", "Flute", "Trumpet", "Drum kit"], status: "pending", isCorrect: false },
  { question: "What does a conductor lead?", answer: "An ensemble of musicians", options: ["An ensemble of musicians", "A dance class", "A recording studio", "A choir audience"], status: "pending", isCorrect: false },
  { question: "Which symbol raises a note by one semitone?", answer: "Sharp", options: ["Sharp", "Flat", "Natural", "Rest"], status: "pending", isCorrect: false },
  { question: "Which instrument is commonly associated with the Scottish Highlands?", answer: "Bagpipes", options: ["Bagpipes", "Oboe", "Sitar", "Trombone"], status: "pending", isCorrect: false },
];

const Food: QuestionsInterface[] = [
  { question: "Which grain is traditionally used to make risotto?", answer: "Rice", options: ["Rice", "Barley", "Quinoa", "Couscous"], status: "pending", isCorrect: false },
  { question: "What is the main ingredient in guacamole?", answer: "Avocado", options: ["Avocado", "Cucumber", "Green peas", "Zucchini"], status: "pending", isCorrect: false },
  { question: "Tofu is made from which bean?", answer: "Soybean", options: ["Soybean", "Chickpea", "Kidney bean", "Lentil"], status: "pending", isCorrect: false },
  { question: "Which herb is traditionally used to make pesto alla genovese?", answer: "Basil", options: ["Basil", "Parsley", "Mint", "Coriander"], status: "pending", isCorrect: false },
  { question: "What is the main ingredient in hummus?", answer: "Chickpeas", options: ["Chickpeas", "Lentils", "Black beans", "Peanuts"], status: "pending", isCorrect: false },
  { question: "Which country is widely associated with paella?", answer: "Spain", options: ["Spain", "Portugal", "Italy", "Greece"], status: "pending", isCorrect: false },
  { question: "What type of pastry is used for a classic croissant?", answer: "Laminated yeast dough", options: ["Laminated yeast dough", "Shortcrust pastry", "Choux pastry", "Filo pastry"], status: "pending", isCorrect: false },
  { question: "Which spice gives many curry dishes a bright yellow color?", answer: "Turmeric", options: ["Turmeric", "Cinnamon", "Paprika", "Nutmeg"], status: "pending", isCorrect: false },
  { question: "What is the primary ingredient in traditional miso paste?", answer: "Fermented soybeans", options: ["Fermented soybeans", "Rice flour", "Seaweed", "Sesame seeds"], status: "pending", isCorrect: false },
  { question: "Which fruit is dried to make a prune?", answer: "Plum", options: ["Plum", "Apricot", "Date", "Fig"], status: "pending", isCorrect: false },
];

export const categories: CategoryInterface[] = [
  {
    category: "Animals",
    questions: Animals,
    icon: PawPrint,
    passed: false,
    backgroundColor: '#FF0000'
  },
  {
    category: "Philippine History",
    questions: PhilippineHistory,
    icon: Landmark,
    passed: false,
    backgroundColor: '#1cb044'
  },
  {
    category: "Science",
    questions: Science,
    icon: FlaskConical,
    passed: false,
    backgroundColor: '#0000FF'
  },
  {
    category: "Geography",
    questions: Geography,
    icon: Map,
    passed: false,
    backgroundColor: '#2f855a'
  },
  {
    category: "Space",
    questions: Space,
    icon: Telescope,
    passed: false,
    backgroundColor: '#5b6abf'
  },
  {
    category: "Literature",
    questions: Literature,
    icon: BookOpen,
    passed: false,
    backgroundColor: '#b7793e'
  },
  {
    category: "Music",
    questions: Music,
    icon: Music2,
    passed: false,
    backgroundColor: '#a34f78'
  },
  {
    category: "Food",
    questions: Food,
    icon: Utensils,
    passed: false,
    backgroundColor: '#d97735'
  },
];
