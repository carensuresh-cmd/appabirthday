// @ts-ignore
import appaTricycle from "./assets/images/1.jpeg";
// @ts-ignore
import img2 from "./assets/images/2.jpeg";
// @ts-ignore
import img3 from "./assets/images/3.jpeg";
// @ts-ignore
import img4 from "./assets/images/4.jpeg";
// @ts-ignore
import img5 from "./assets/images/5.jpeg";
// @ts-ignore
import img6 from "./assets/images/6.jpeg";
// @ts-ignore
import img7 from "./assets/images/7.jpeg";
// @ts-ignore
import img8 from "./assets/images/8.jpeg";
// @ts-ignore
import img9 from "./assets/images/9.jpeg";
// @ts-ignore
import img10 from "./assets/images/10.jpeg";
// @ts-ignore
import img11 from "./assets/images/11.jpeg";
// @ts-ignore
import img12 from "./assets/images/12.jpeg";
// @ts-ignore
import img13 from "./assets/images/13.jpeg";
// @ts-ignore
import img14 from "./assets/images/14.jpeg";
// @ts-ignore
import img15 from "./assets/images/15.jpeg";
// @ts-ignore
import img16 from "./assets/images/16.jpeg";
// @ts-ignore
import img17 from "./assets/images/17.jpeg";
// @ts-ignore
import img18 from "./assets/images/18.jpeg";
// @ts-ignore
import img19 from "./assets/images/19.JPG";
// @ts-ignore
import img21 from "./assets/images/21.JPG";
// @ts-ignore
import img22 from "./assets/images/22.JPG";
// @ts-ignore
import img23 from "./assets/images/23.JPG";
// @ts-ignore
import img24 from "./assets/images/24.JPG";
// @ts-ignore
import img25 from "./assets/images/25.jpeg";
// @ts-ignore
import img26 from "./assets/images/26.jpeg";
// @ts-ignore
import img27 from "./assets/images/27.jpeg";


export interface MemoryItem {
  id: string;
  era: string;
  year?: string;
  imageUrl: string;
  caption: string;
  description: string;
}

export interface LetterItem {
  id: string;
  sender: string;
  relation: string;
  quizQuestion: string;
  quizOptions: string[];
  correctAnswer: string;
  quizHint: string;
  letterText: string;
  signature: string;
  accentColor: string; // e.g., 'gold', 'slate', 'zinc', 'neutral', 'gray'
}

export const MEMORIES: MemoryItem[] = [
  {
    id: "tricycle",
    era: "Kerala Roots",
    year: "Childhood Ride",
    imageUrl: appaTricycle,
    caption: "Since we don’t have a “when you were born” picture (probably because technology wasn’t even a word back then, hehe), this is the oldest one we could find. Happy little cycling days with Santhoshappa.",
    description: "Since we don’t have a “when you were born” picture (probably because technology wasn’t even a word back then, hehe), this is the oldest one we could find. Happy little cycling days with Santhoshappa."
  },
  {
    id: "img2",
    era: "Early Memories",
    year: "Youthful Days",
    imageUrl: img2,
    caption: "The “growing up pains” era. A very forced to take a picture kind of picture.",
    description: "The “growing up pains” era. A very forced to take a picture kind of picture."
  },
  {
    id: "img3",
    era: "Milestones",
    year: "With Dearest Friends",
    imageUrl: img3,
    caption: "Amongst all the other glories, add “School Captain” to the résumé. This is the picture that motivated me to become Head Girl.",
    description: "Amongst all the other glories, add “School Captain” to the résumé. This is the picture that motivated me to become Head Girl."
  },
  {
    id: "img4",
    era: "College Life",
    year: "Younger Days",
    imageUrl: img4,
    caption: "Young college boy Appa - back in the good old days of looking good and actually having hair.",
    description: "Young college boy Appa - back in the good old days of looking good and actually having hair."
  },
  {
    id: "img5",
    era: "Grooming Era",
    year: "Priceless Style",
    imageUrl: img5,
    caption: "The moustache and French beard era.",
    description: "The moustache and French beard era."
  },
  {
    id: "img6",
    era: "Clean Shaven",
    year: "Facial Hair Experiments",
    imageUrl: img6,
    caption: "The “guess the facial hair didn’t suit me” picture.",
    description: "The “guess the facial hair didn’t suit me” picture."
  },
  {
    id: "img7",
    era: "Mother's Pride",
    year: "A Loving Son",
    imageUrl: img7,
    caption: "Ammachi and her favorite son.",
    description: "Ammachi and her favorite son."
  },
  {
    id: "img8",
    era: "Pillars of Strength",
    year: "Generations",
    imageUrl: img8,
    caption: "The man who raised the man who is raising us",
    description: "The man who raised the man who is raising us"
  },
  {
    id: "img9",
    era: "New Chapter",
    year: "Amma Enters",
    imageUrl: img9,
    caption: "Amma has officially entered the picture. Beautiful, pretty Amma decided to marry someone like you. Respect.",
    description: "Amma has officially entered the picture. Beautiful, pretty Amma decided to marry someone like you. Respect."
  },
  {
    id: "img10",
    era: "Love Story",
    year: "Sweet Beginnings",
    imageUrl: img10,
    caption: "Pretty Amma again, where the love story begins.",
    description: "Pretty Amma again, where the love story begins."
  },
  {
    id: "img11",
    era: "NRI Couple",
    year: "Sailing Away",
    imageUrl: img11,
    caption: "The NRI couple era.",
    description: "The NRI couple era."
  },
  {
    id: "img12",
    era: "New Parents",
    year: "Firstborn",
    imageUrl: img12,
    caption: "The NRI couple had their first cute baby girl.",
    description: "The NRI couple had their first cute baby girl."
  },
  {
    id: "img13",
    era: "Growing Family",
    year: "Double the Joy",
    imageUrl: img13,
    caption: "Family of 3, soon to become 4",
    description: "Family of 3, soon to become 4"
  },
  {
    id: "img14",
    era: "Warm Outings",
    year: "Blessed Growth",
    imageUrl: img14,
    caption: "The NRI couple had their second fat, chubby, cute baby boy.",
    description: "The NRI couple had their second fat, chubby, cute baby boy."
  },
  {
    id: "img15",
    era: "Sincere Sacrifices",
    year: "Beach Outing",
    imageUrl: img15,
    caption: "Family beach time, wow. Even when we were kids, you always made sure we had the best, stayed happy, and never had anything to complain about.",
    description: "Family beach time, wow. Even when we were kids, you always made sure we had the best, stayed happy, and never had anything to complain about."
  },
  {
    id: "img16",
    era: "T-Shirt Check",
    year: "Classic Wardrobe",
    imageUrl: img16,
    caption: "Ten years later and you still have this T-shirt. Please buy new clothes.",
    description: "Ten years later and you still have this T-shirt. Please buy new clothes."
  },
  {
    id: "img17",
    era: "Blessed Children",
    year: "A Father's Love",
    imageUrl: img17,
    caption: "Always lucky to have you as our Appa.",
    description: "Always lucky to have you as our Appa."
  },
  {
    id: "img18",
    era: "COVID Era",
    year: "Quarantine",
    imageUrl: img18,
    caption: "Throwback to the COVID era.",
    description: "Throwback to the COVID era."
  },
  {
    id: "img19",
    era: "Husband and Dad",
    year: "True Partnership",
    imageUrl: img19,
    caption: "The best husband and Appa to Amma.",
    description: "The best husband and Appa to Amma."
  },
  {
    id: "img21",
    era: "Full Family",
    year: "All Together",
    imageUrl: img21,
    caption: "Full family picture (missing Rio here).",
    description: "Full family picture (missing Rio here)."
  },
  {
    id: "img22",
    era: "Hair Comb Days",
    year: "Brotherly Style",
    imageUrl: img22,
    caption: "Back when Naithu used to comb his hair.",
    description: "Back when Naithu used to comb his hair."
  },
  {
    id: "img23",
    era: "Appa & Rio",
    year: "The Favorite Son",
    imageUrl: img23,
    caption: "Clearly, Appa loves Rio more than his children.",
    description: "Clearly, Appa loves Rio more than his children."
  },
  {
    id: "img24",
    era: "Gurgaon Trip",
    year: "On the Road",
    imageUrl: img24,
    caption: "Gurgaon Trip",
    description: "Gurgaon Trip"
  },
  {
    id: "img25",
    era: "Learning Love",
    year: "Eternal Class",
    imageUrl: img25,
    caption: "We have learnt what love is from the both of you",
    description: "We have learnt what love is from the both of you"
  },
  {
    id: "img26",
    era: "Cheerleaders",
    year: "Fan Club",
    imageUrl: img26,
    caption: "We will always be your biggest cheerleaders Appa.",
    description: "We will always be your biggest cheerleaders Appa."
  },
  {
    id: "img27",
    era: "Same T-Shirt Again",
    year: "Wardrobe Check",
    imageUrl: img27,
    caption: "Same t-shirt check.",
    description: "Same t-shirt check."
  }
];

export const LETTERS: LetterItem[] = [
  {
    id: "amma",
    sender: "Amma",
    relation: "Your Lovely Wife",
    quizQuestion: "What is Amma’s go to comfort food",
    quizOptions: ["Biriyani", "Chor and curry", "Kappa and beef", "Kanji"],
    correctAnswer: "Chor and curry",
    quizHint: "",
    letterText: "Happy Birthday to my amazing husband. I am so deeply proud of the person you are and everything you do. I am so blessed and grateful to God for this wonderful gift in my life. Thank you for your love, kindness, care, compassion and support to our kids&their friends, to our family, subordinates and to everyone you meet, and for the beautiful life we are building together. Continue to be like this. May God guide and give his grace & strength to live a life pleasing unto him. Love you so much 😘💐",
    signature: "With all my love, Amma",
    accentColor: "gold"
  },
  {
    id: "naithu",
    sender: "Naithu",
    relation: "Your Lovely Son",
    quizQuestion: "What is Naithu’s favorite football team?",
    quizOptions: ["Manchester City", "FC Barcelona", "Manchester United", "Liverpool FC"],
    correctAnswer: "Manchester City",
    quizHint: "",
    letterText: "Happy Birthday Appa. You make everything feel a lot better. You may get angry sometimes but I realize it is all for the better. Thank you for being there for me.",
    signature: "Always your little champion, Naithu",
    accentColor: "slate"
  },
  {
    id: "kuttu",
    sender: "Kuttu",
    relation: "Your Lovely Daughter",
    quizQuestion: "What is Kuttu’s favorite fruit?",
    quizOptions: ["Litchi", "Strawberry", "Mango", "Watermelon"],
    correctAnswer: "Mango",
    quizHint: "",
    letterText: "Happy Birthday, Appa. I hope you had an amazing day. This is just a small little gift from us to make your day a little more special. I wish I was there with you right now. I miss you a lot, Appa. Thank you for being the best Appa anyone could ever ask for. I think all my friends know how much you mean to me at this point - they’ve stopped saying “Caren’s dad and mom” and just call you Appa and Amma like I do. That itself says so much about the kind of love and comfort you both give to those everyone around you. I hope I make you proud one day for all the sacrifices you’ve made for us. Even on the hardest days, you still make sure to smile and stay strong for us. You are always there for everyone else before yourself, and you’re genuinely one of the most selfless people I know. You’ve given us such a beautiful life filled with love, comfort, laughter, and security, and I don’t think I’ll ever truly be able to explain how grateful I am for that. No matter how old I grow, I’ll always be your and Amma’s little girl, the one who looks for you both first whenever something good or bad happens. Thank you for loving us so quietly, so deeply, and so endlessly. We are lucky every single day to call you our Appa. I love you so much.",
    signature: "Your darling daughter, Kuttu",
    accentColor: "zinc"
  },
  {
    id: "aunty",
    sender: "Aunty",
    relation: "Your Lovely Shanthi",
    quizQuestion: "When is Aunty’s actual birthday",
    quizOptions: ["August 18", "Dec 23", "December 24", "Aug 21"],
    correctAnswer: "December 24",
    quizHint: "",
    letterText: "Happy birthday Papa. God bless you Papa.",
    signature: "With warm wishes, Shanthi",
    accentColor: "neutral"
  },
  {
    id: "rio",
    sender: "Rio",
    relation: "Your Lovely Dog",
    quizQuestion: "Which month of 2022 did we get Rio?",
    quizOptions: ["August", "September", "October", "November"],
    correctAnswer: "September",
    quizHint: "",
    letterText: "Bow. Bow. Bow. Bow.",
    signature: "Tail-wags and licks, Rio 🐾",
    accentColor: "gray"
  }
];
