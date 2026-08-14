let colours = ["#FFD6E0", "#D6EAFF", "#D9F7D6", "#E8D6FF", "#FFE8C2"];
let currentColour = 0;

function changeColour() {
    let items = document.querySelectorAll("body, h1, p, button");
    let colour = colours[currentColour];

    items.forEach(function(item) {
        item.style.backgroundColor = colour;
    });

    currentColour = currentColour + 1;

    if (currentColour >= colours.length) {
        currentColour = 0;
    }
}