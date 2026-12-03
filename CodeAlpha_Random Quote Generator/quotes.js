const QUOTES = [
  {
    text: "Simplicity is the ultimate sophistication.",
    author: "Leonardo da Vinci",
    category: "Wisdom"
  },
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    category: "Inspiration"
  },
  {
    text: "In the middle of difficulty lies opportunity.",
    author: "Albert Einstein",
    category: "Wisdom"
  },
  {
    text: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius",
    category: "Perseverance"
  },
  {
    text: "Do what you can, with what you have, where you are.",
    author: "Theodore Roosevelt",
    category: "Action"
  },
  {
    text: "Act as if what you do makes a difference. It does.",
    author: "William James",
    category: "Inspiration"
  },
  {
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
    category: "Courage"
  },
  {
    text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
    author: "Will Durant",
    category: "Habit"
  },
  {
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
    category: "Hope"
  },
  {
    text: "Happiness depends upon ourselves.",
    author: "Aristotle",
    category: "Philosophy"
  },
  {
    text: "Turn your wounds into wisdom.",
    author: "Oprah Winfrey",
    category: "Growth"
  },
  {
    text: "Change your thoughts and you change your world.",
    author: "Norman Vincent Peale",
    category: "Mindset"
  },
  {
    text: "The secret of getting ahead is getting started.",
    author: "Mark Twain",
    category: "Action"
  },
  {
    text: "Knowing yourself is the beginning of all wisdom.",
    author: "Aristotle",
    category: "Wisdom"
  },
  {
    text: "Everything you've ever wanted is sitting on the other side of fear.",
    author: "George Addair",
    category: "Courage"
  },
  {
    text: "What we think, we become.",
    author: "Buddha",
    category: "Mindset"
  },
  {
    text: "Doubt kills more dreams than failure ever will.",
    author: "Suzy Kassem",
    category: "Courage"
  },
  {
    text: "Creativity is intelligence having fun.",
    author: "Albert Einstein",
    category: "Creativity"
  },
  {
    text: "Life is what happens when you're busy making other plans.",
    author: "John Lennon",
    category: "Life"
  },
  {
    text: "You must be the change you wish to see in the world.",
    author: "Mahatma Gandhi",
    category: "Inspiration"
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
    category: "Confidence"
  },
  {
    text: "Never let the fear of striking out keep you from playing the game.",
    author: "Babe Ruth",
    category: "Courage"
  },
  {
    text: "The mind is everything. What you think you become.",
    author: "Buddha",
    category: "Wisdom"
  },
  {
    text: "An unexamined life is not worth living.",
    author: "Socrates",
    category: "Philosophy"
  },
  {
    text: "Your time is limited, so don't waste it living someone else's life.",
    author: "Steve Jobs",
    category: "Life"
  },
  {
    text: "I have not failed. I've just found 10,000 ways that won't work.",
    author: "Thomas Edison",
    category: "Perseverance"
  },
  {
    text: "He who has a why to live can bear almost any how.",
    author: "Friedrich Nietzsche",
    category: "Philosophy"
  },
  {
    text: "To live is the rarest thing in the world. Most people exist, that is all.",
    author: "Oscar Wilde",
    category: "Life"
  },
  {
    text: "Not all those who wander are lost.",
    author: "J.R.R. Tolkien",
    category: "Inspiration"
  },
  {
    text: "Stay hungry, stay foolish.",
    author: "Whole Earth Catalog / Steve Jobs",
    category: "Growth"
  },
  {
    text: "Waste no more time arguing what a good man should be. Be one.",
    author: "Marcus Aurelius",
    category: "Wisdom"
  },
  {
    text: "You miss 100% of the shots you don't take.",
    author: "Wayne Gretzky",
    category: "Action"
  },
  {
    text: "The journey of a thousand miles begins with one step.",
    author: "Lao Tzu",
    category: "Action"
  },
  {
    text: "It is during our darkest moments that we must focus to see the light.",
    author: "Aristotle",
    category: "Hope"
  },
  {
    text: "Peace comes from within. Do not seek it without.",
    author: "Buddha",
    category: "Mindset"
  },
  {
    text: "Real integrity is doing the right thing, knowing that nobody's going to know whether you did it or not.",
    author: "Oprah Winfrey",
    category: "Integrity"
  },
  {
    text: "The greatest glory in living lies not in never falling, but in rising every time we fall.",
    author: "Nelson Mandela",
    category: "Perseverance"
  },
  {
    text: "If you want to lift yourself up, lift up someone else.",
    author: "Booker T. Washington",
    category: "Wisdom"
  },
  {
    text: "The way to get started is to quit talking and begin doing.",
    author: "Walt Disney",
    category: "Action"
  },
  {
    text: "The best revenge is massive success.",
    author: "Frank Sinatra",
    category: "Inspiration"
  },
  {
    text: "Difficulties strengthen the mind, as labor does the body.",
    author: "Seneca",
    category: "Philosophy"
  },
  {
    text: "Nothing in life is to be feared, it is only to be understood. Now is the time to understand more, so that we may fear less.",
    author: "Marie Curie",
    category: "Science"
  },
  {
    text: "Perfection is achieved, not when there is nothing more to add, but when there is nothing left to take away.",
    author: "Antoine de Saint-Exupéry",
    category: "Design"
  },
  {
    text: "Focus is a muscle; practice is how we flex it.",
    author: "Cal Newport",
    category: "Focus"
  },
  {
    text: "Be kind whenever possible. It is always possible.",
    author: "Dalai Lama",
    category: "Wisdom"
  },
  {
    text: "We suffer more often in imagination than in reality.",
    author: "Seneca",
    category: "Philosophy"
  },
  {
    text: "What you do makes a difference, and you have to decide what kind of difference you want to make.",
    author: "Jane Goodall",
    category: "Inspiration"
  },
  {
    text: "If you cannot do great things, do small things in a great way.",
    author: "Napoleon Hill",
    category: "Excellence"
  },
  {
    text: "Silence is a source of great strength.",
    author: "Lao Tzu",
    category: "Peace"
  },
  {
    text: "There are no shortcuts to any place worth going.",
    author: "Beverly Sills",
    category: "Perseverance"
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = QUOTES;
}

