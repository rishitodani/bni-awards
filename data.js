// Awards shown in this order. Edit names, descriptions and appreciation lines freely.
// Keep each `id` short, lowercase, no spaces, and never change it once votes exist.
export const AWARDS = [
  {
    id: "two-am-friend",
    name: "2 AM Friend",
    emoji: "🌙",
    question: "Who is the one you can call anytime?",
    appreciation: "Always there, whatever the hour: the friend every member can count on.",
  },
  {
    id: "second-family",
    name: "Second Family Award",
    emoji: "🤝",
    question: "Who has become your closest new friend in the chapter?",
    appreciation: "The new friendship that already feels like family.",
  },
  {
    id: "gujaad-king",
    name: "The Jugaad King",
    emoji: "👑",
    question: "Who can get anything done using their connections?",
    appreciation: "No problem too big, no contact too far: they always find a way.",
  },
  {
    id: "bni-politician",
    name: "The BNI Politician",
    emoji: "🎩",
    question: "Who can handle almost anything?",
    appreciation: "Calm in every storm: the one who can handle almost anything.",
  },
  {
    id: "thirty-sec-superstar",
    name: "30 Sec Superstar",
    emoji: "🎤",
    question: "Whose 30-second pitch do you wait for every Friday?",
    appreciation: "The 30 seconds the whole room waits for, every single Friday.",
  },
];

// Members (voters and nominees). Edit spellings here if needed.
export const MEMBERS = [
  "Akshat Agarwal", "Kamlesh Agarwal", "Mayank Agarwal", "Sanjeev Agarwal",
  "Vinay Bajoria", "Arun Bhartia", "Rohan Bhattacharjee", "Radha Bhattad",
  "Raghav Bhattad", "Gautam Buchhasea", "Roshan Burnwal", "Arnab Chakraborty",
  "Manish Chaudhary", "Rakesh Choudhury", "Sudip Choudhury", "Dipankar Dey",
  "Debasish Dutta", "Harsh Gourisaria", "Chirag Kanodia", "Sarat Kanodia",
  "Priya Kantam", "Ankur Kedia", "Dev Kejriwal", "Nikhil Kejriwal",
  "Ankit Khaitan", "Pranit Kotriwala", "Bishwas Kumar", "Arbind Kumar Burnwal",
  "Ankush Kumar Singh", "Vikash Kumar", "Abhishek Kyal", "Manish Kyal",
  "Amit Lalchandani", "Nikunj Loyalka", "Prithvi Luharuwala", "David Mahato",
  "Maitreyee Mallick", "Jainendra Manot", "Priyanka Maondia", "Aditya Mundhra",
  "Arkendu Pal", "Sudip Rajguru", "Vikas Ranjan Rai", "Siddhartha Roy",
  "Anurag Saraogi", "Pratik Sarayan", "Shivang Satnalika", "Dhiraj Kumar Sharma",
  "Gurpreet Singh", "Akshit Tantia", "Ashutosh Tiwari", "Rishi Todani",
  "Akash Vats", "Patrick Wang",
].sort((a, b) => a.localeCompare(b));

export const slug = (name) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const NAME_BY_ID = Object.fromEntries(MEMBERS.map((n) => [slug(n), n]));
export const AWARD_BY_ID = Object.fromEntries(AWARDS.map((a) => [a.id, a]));
