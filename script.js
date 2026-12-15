quote = document.getElementById("quote");
quotes = [
    "\"You have to put the CD <em>in</em> your computer\"",
    "I went to the store store and bought the store of stores that don't sell themselves. Can I sell this store in this store?",
    "Artinian reciprocity is just quadratic reciprocity adhering to DEI standards.",
    "Why was 7 afraid of 8? Because 8 9 10.",
    "We have narrowed the phrase \"same time last week\" as being invented after a week.",
    "I've figured out how to have my fork and eat my cake too.",
    "mfw Dijkstra algorithm removed ⅔ the edges of my family tree ¯o¯",
    "The word \"is\", painted on the wall, with the tail of the 's' being connected to the penstroke of an anthropomorphic representation of the word \"the\". The writing is on the wall.",
    "Tornado watch? I suppose it does rotate.",
    "High school bullies becoming mathematicians after learning about the wedge product.",
    "What is an onion, but just an onion with another layer?",
    "What do you call the ring of integers again? It's O_K, grandma, let's get you to bed."
];
quote.innerHTML = quotes[Math.floor(Math.random()*quotes.length)];