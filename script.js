let phrases = [
    { title: "First", text: "first text"},
    { title: "Second", text: "second text"},
    { title: "Third", text: "third text"},
    { title: "Fourth", text: "fourth text"}
];

const title = document.getElementById("titulo");
const text = document.getElementById("texto");
const button = document.getElementById("boton");
const prev = document.getElementById("prev");

function show(item) {
    title.textContent = item.title;
    text.textContent = item.text;
}

show(phrases[0]);

let index = 0;

button.addEventListener("click", () => {
    index  = index + 1;
    if ( index === phrases.length) {
     index = 0;
    }
    show(phrases[index]);
});

    prev.addEventListener("click", () => {
    index  = index - 1;
    if ( index < 0) {
     index = -phrases.length - 1;
    }
    show(phrases[index]);
});

fetch("https://jsonplaceholder.typicodee.com/posts")
.then(response => response.json())
.then(data =>{
    phrases = data.map(post => ({ title: post.title, text: post.body}));
    show(phrases[0]);
});