console.log("content script loaded");
var quotes = [ `"Resentment is like drinking poison and waiting for your enemies to die."
--Nelson Mandela`,

`"It's not what happens to you, but how you react to it that matters."
--Epictetus`,

      `"Do not take life too seriously. You will not get out alive."
--Elbert Hubbard`,

      `"You miss 100% of the shots you don't take."
--Wayne Gretzy`,

      `"The best revenge is massive success."
--Frank Sinatra`
]


var lastIndex = -1;
function generateQuote() {
  var randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * quotes.length);
  } while (randomIndex === lastIndex);

  document.getElementById("quote").innerText = quotes[randomIndex];
  lastIndex = randomIndex;
}