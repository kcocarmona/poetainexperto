// Inspirational Quotes Database with Amazon Book Links
const quotes = [
    {
        text: "The only way to do great work is to love what you do.",
        author: "Steve Jobs",
        book: "Steve Jobs by Walter Isaacson",
        amazonLink: "https://www.amazon.com/Steve-Jobs-Walter-Isaacson/dp/1451648537"
    },
    {
        text: "In the middle of difficulty lies opportunity.",
        author: "Albert Einstein",
        book: "Einstein: His Life and Universe by Walter Isaacson",
        amazonLink: "https://www.amazon.com/Einstein-Life-Universe-Walter-Isaacson/dp/0743264738"
    },
    {
        text: "The future belongs to those who believe in the beauty of their dreams.",
        author: "Eleanor Roosevelt",
        book: "The Autobiography of Eleanor Roosevelt",
        amazonLink: "https://www.amazon.com/Autobiography-Eleanor-Roosevelt/dp/0061351547"
    },
    {
        text: "It does not matter how slowly you go as long as you do not stop.",
        author: "Confucius",
        book: "The Analects of Confucius",
        amazonLink: "https://www.amazon.com/Analects-Penguin-Classics-Confucius/dp/0140443487"
    },
    {
        text: "Everything you've ever wanted is on the other side of fear.",
        author: "George Addair",
        book: "Principles and Practices of Management",
        amazonLink: "https://www.amazon.com/s?k=george+addair+management"
    },
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt",
        book: "Theodore Roosevelt: An Autobiography",
        amazonLink: "https://www.amazon.com/Theodore-Roosevelt-Autobiography-Review-Books/dp/0940450186"
    },
    {
        text: "The only impossible journey is the one you never begin.",
        author: "Tony Robbins",
        book: "Awaken the Giant Within",
        amazonLink: "https://www.amazon.com/Awaken-Giant-Within-Immediate-Emotional/dp/0671791540"
    },
    {
        text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
        author: "Winston Churchill",
        book: "Churchill: A Life by Martin Gilbert",
        amazonLink: "https://www.amazon.com/Churchill-Life-Martin-Gilbert/dp/0805023968"
    },
    {
        text: "Your time is limited, don't waste it living someone else's life.",
        author: "Steve Jobs",
        book: "Steve Jobs by Walter Isaacson",
        amazonLink: "https://www.amazon.com/Steve-Jobs-Walter-Isaacson/dp/1451648537"
    },
    {
        text: "The best time to plant a tree was 20 years ago. The second best time is now.",
        author: "Chinese Proverb",
        book: "The Book of Chinese Proverbs",
        amazonLink: "https://www.amazon.com/s?k=chinese+proverbs+book"
    },
    {
        text: "Don't watch the clock; do what it does. Keep going.",
        author: "Sam Levenson",
        book: "In One Era and Out the Other",
        amazonLink: "https://www.amazon.com/s?k=sam+levenson+books"
    },
    {
        text: "The only person you are destined to become is the person you decide to be.",
        author: "Ralph Waldo Emerson",
        book: "Self-Reliance and Other Essays",
        amazonLink: "https://www.amazon.com/Self-Reliance-Other-Essays-Dover-Thrift/dp/0486277909"
    },
    {
        text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.",
        author: "Ralph Waldo Emerson",
        book: "Essays by Ralph Waldo Emerson",
        amazonLink: "https://www.amazon.com/Essays-Ralph-Waldo-Emerson/dp/0674267206"
    },
    {
        text: "The way to get started is to quit talking and begin doing.",
        author: "Walt Disney",
        book: "Walt Disney: The Triumph of the American Imagination",
        amazonLink: "https://www.amazon.com/Walt-Disney-Triumph-American-Imagination/dp/0679757473"
    },
    {
        text: "Don't be pushed around by the fears in your mind. Be led by the dreams in your heart.",
        author: "Roy T. Bennett",
        book: "The Light in the Heart",
        amazonLink: "https://www.amazon.com/Light-Heart-Roy-T-Bennett/dp/1945826010"
    },
    {
        text: "Life is 10% what happens to you and 90% how you react to it.",
        author: "Charles R. Swindoll",
        book: "Attitude: Your Most Priceless Possession",
        amazonLink: "https://www.amazon.com/s?k=charles+swindoll+attitude"
    },
    {
        text: "The greatest glory in living lies not in never falling, but in rising every time we fall.",
        author: "Nelson Mandela",
        book: "Long Walk to Freedom",
        amazonLink: "https://www.amazon.com/Long-Walk-Freedom-Autobiography-Mandela/dp/0316548189"
    },
    {
        text: "I have not failed. I've just found 10,000 ways that won't work.",
        author: "Thomas Edison",
        book: "Edison: A Biography by Matthew Josephson",
        amazonLink: "https://www.amazon.com/Edison-Biography-Matthew-Josephson/dp/0471548065"
    },
    {
        text: "Whether you think you can or you think you can't, you're right.",
        author: "Henry Ford",
        book: "My Life and Work by Henry Ford",
        amazonLink: "https://www.amazon.com/My-Life-Work-Henry-Ford/dp/1614270953"
    },
    {
        text: "The mind is everything. What you think you become.",
        author: "Buddha",
        book: "The Dhammapada",
        amazonLink: "https://www.amazon.com/Dhammapada-Translation-Buddhist-Classic-Annotations/dp/1590303806"
    },
    {
        text: "Do what you can, with what you have, where you are.",
        author: "Theodore Roosevelt",
        book: "Theodore Roosevelt: An Autobiography",
        amazonLink: "https://www.amazon.com/Theodore-Roosevelt-Autobiography-Review-Books/dp/0940450186"
    },
    {
        text: "If you want to lift yourself up, lift up someone else.",
        author: "Booker T. Washington",
        book: "Up from Slavery",
        amazonLink: "https://www.amazon.com/Up-Slavery-Booker-T-Washington/dp/1503290395"
    },
    {
        text: "The pessimist sees difficulty in every opportunity. The optimist sees opportunity in every difficulty.",
        author: "Winston Churchill",
        book: "Never Give In!: Winston Churchill's Speeches",
        amazonLink: "https://www.amazon.com/Never-Give-Winstons-Churchills-Speeches/dp/0786868449"
    },
    {
        text: "Life shrinks or expands in proportion to one's courage.",
        author: "Anaïs Nin",
        book: "The Diary of Anaïs Nin",
        amazonLink: "https://www.amazon.com/Diary-Anais-Nin-1931-1934/dp/0156260301"
    },
    {
        text: "It is never too late to be what you might have been.",
        author: "George Eliot",
        book: "Middlemarch by George Eliot",
        amazonLink: "https://www.amazon.com/Middlemarch-Penguin-Classics-George-Eliot/dp/0141439548"
    },
    {
        text: "The best revenge is massive success.",
        author: "Frank Sinatra",
        book: "Frank: The Voice by James Kaplan",
        amazonLink: "https://www.amazon.com/Frank-Voice-James-Kaplan/dp/0767923464"
    },
    {
        text: "I am not a product of my circumstances. I am a product of my decisions.",
        author: "Stephen Covey",
        book: "The 7 Habits of Highly Effective People",
        amazonLink: "https://www.amazon.com/Habits-Highly-Effective-People-Powerful/dp/1982137274"
    },
    {
        text: "When one door of happiness closes, another opens; but often we look so long at the closed door that we do not see the one which has been opened for us.",
        author: "Helen Keller",
        book: "The Story of My Life",
        amazonLink: "https://www.amazon.com/Story-My-Life-Helen-Keller/dp/0553213873"
    },
    {
        text: "Everything has beauty, but not everyone can see it.",
        author: "Confucius",
        book: "The Analects of Confucius",
        amazonLink: "https://www.amazon.com/Analects-Penguin-Classics-Confucius/dp/0140443487"
    },
    {
        text: "The journey of a thousand miles begins with one step.",
        author: "Lao Tzu",
        book: "Tao Te Ching",
        amazonLink: "https://www.amazon.com/Tao-Te-Ching-Laozi/dp/0061142662"
    }
];

// App State
let currentQuoteIndex = -1;
let viewedQuotes = 0;

// DOM Elements
const quoteText = document.getElementById('quoteText');
const authorName = document.getElementById('authorName');
const bookInfo = document.getElementById('bookInfo');
const amazonLink = document.getElementById('amazonLink');
const newQuoteBtn = document.getElementById('newQuoteBtn');
const totalQuotesEl = document.getElementById('totalQuotes');
const quotesViewedEl = document.getElementById('quotesViewed');

// Initialize App
function init() {
    totalQuotesEl.textContent = quotes.length;
    displayRandomQuote();

    // Event Listeners
    newQuoteBtn.addEventListener('click', displayRandomQuote);

    // Keyboard shortcut: Space bar for new quote
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && e.target === document.body) {
            e.preventDefault();
            displayRandomQuote();
        }
    });
}

// Display Random Quote
function displayRandomQuote() {
    // Add loading effect
    quoteText.classList.add('loading');

    setTimeout(() => {
        // Get random quote (avoid repeating the same quote)
        let newIndex;
        do {
            newIndex = Math.floor(Math.random() * quotes.length);
        } while (newIndex === currentQuoteIndex && quotes.length > 1);

        currentQuoteIndex = newIndex;
        const quote = quotes[currentQuoteIndex];

        // Update content
        quoteText.textContent = quote.text;
        authorName.textContent = quote.author;
        bookInfo.textContent = quote.book;
        amazonLink.href = quote.amazonLink;

        // Update stats
        viewedQuotes++;
        quotesViewedEl.textContent = viewedQuotes;

        // Remove loading effect
        quoteText.classList.remove('loading');

        // Trigger animation
        quoteText.style.animation = 'none';
        setTimeout(() => {
            quoteText.style.animation = '';
        }, 10);
    }, 300);
}

// Start the app when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
