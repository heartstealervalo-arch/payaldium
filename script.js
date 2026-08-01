const openBtn = document.getElementById("openBtn");

const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");

const title = document.getElementById("title");
const message = document.getElementById("message");
const nextBtn = document.getElementById("nextBtn");

const scenes = [

{
title:"The Kiran to my thodi si bujhi hui zindagi ✨",
text:"Bolte the na I don't put in efforts ,so this one is for you madam ji"
},

{
title:"Meri random bakbak sunne wali,mere faltu jokes tolerate karne wali😂",
text:"A very toxic(thodi sweet si) Mahila once entered my life..."
},

{
title:"Animals ki rakshak🐔",
text:"...and somehow managed to reduce both my chicken consumption... and my stress. 🐔✨"
},

{
title:"Just like your name Payal, you added a little music to my ordinary steps 💛",
text:"Whether it was...\n\n🐶 talking about animals,\n\n💛 cute bewajah nok-jhok,\n\n😊 pyaari baatein (including the toxic ones 😂),\n\n😤 or your harmless gussa...\n\n...you somehow made ordinary conversations feel memorable."
},

{
title:"You’re the kind of person ,people are lucky to find ✨",
text:"Thank you for all the random conversations.\n\nThank you for being yourself.\n\nThank you for being there during one of the lowest phases of my life.\n\nHonestly, I'm short on words to describe how much I appreciate you..."
},

{
title:"Thank you for putting in the efforts, even when this bhondu failed to 💛",
text:"Thank you, Payal.\n\nAnd thank you for making this difficult year a little more entertaining."
},

{
title:"From hlo to countless random conversations glad this friendship happened ✨",
text:"I hope life gives you amazing friends\n(bhool mat jaiyo mujhe 😤),\n\ncountless beautiful memories,\n\nand lots of happiness."
},

{
title:"Thank you for everything dude✨",
text:"Happy Friendship Day, Payaldium 💛\n\n(my pyaari toxic mahila mitr.)"
}

];

let current = 0;

function showScene() {
    title.textContent = scenes[current].title;
    message.textContent = scenes[current].text;
}

openBtn.addEventListener("click", function () {
    page1.classList.add("hidden");
    page2.classList.remove("hidden");
    showScene();
});

nextBtn.addEventListener("click", function () {
    current++;

    if (current < scenes.length) {
        showScene();
    } else {
        nextBtn.style.display = "none";
        title.textContent = "💛";
        message.textContent = "Made with lots of dosti (and thode se efforts) 🌼";
    }
});