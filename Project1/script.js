
// =================================
// MOTOVERSE INTERACTIONS
// =================================

// HERO BUTTON
const exploreButton = document.querySelector("#explore-btn");

exploreButton.addEventListener("click", function () {
    document.querySelector("#bikes").scrollIntoView({
        behavior: "smooth"
    });
});


// SHOWCASE BUTTON
const showcaseButton = document.querySelector("#showcase-btn");

showcaseButton.addEventListener("click", function () {
    document.querySelector("#bikes").scrollIntoView({
        behavior: "smooth"
    });
});


// CONTACT FORM
const contactForm = document.querySelector("#contact-form");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    alert("Thank you! Your message has been received.");

    contactForm.reset();

});


// BIKE SELECTOR

const bikeLinks = document.querySelectorAll(".select-bike");

const bikeData = {
    ninja: {
        name: "KAWASAKI NINJA",
        category: "SUPERSPORT",
        description: "Precision, performance and aggressive styling.",
        image: "assets/ninja.png"
    },

    r15: {
        name: "YAMAHA R15",
        category: "SPORTS",
        description: "Designed for riders who love every corner.",
        image: "assets/r15.png"
    },

    ktm: {
        name: "KTM RC",
        category: "TRACK INSPIRED",
        description: "Bold character with a racing-inspired attitude.",
        image: "assets/ktm.png"
    }
};

const showcaseName = document.querySelector("#showcase-name");
const showcaseCategory = document.querySelector("#showcase-category");
const showcaseDescription = document.querySelector("#showcase-description");
const showcaseImage = document.querySelector("#showcase-bike-image");


let currentBikeIndex = 0;

const bikeList = Object.keys(bikeData);

function displayBike(index) {

    currentBikeIndex = index;

    const selectedBike = bikeData[bikeList[currentBikeIndex]];

    showcaseName.textContent = selectedBike.name;
    showcaseCategory.textContent = selectedBike.category;
    showcaseDescription.textContent = selectedBike.description;
    showcaseImage.src = selectedBike.image;
    showcaseImage.alt = selectedBike.name;
}


// SELECT BIKE FROM FEATURED CARDS

bikeLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        const selectedBike = link.dataset.bike;
        const index = bikeList.indexOf(selectedBike);

        displayBike(index);

    });

});


// PREVIOUS BIKE

document.querySelector("#prev-bike").addEventListener("click", function() {

    let newIndex = currentBikeIndex - 1;

    if (newIndex < 0) {
        newIndex = bikeList.length - 1;
    }

    displayBike(newIndex);

});


// NEXT BIKE

document.querySelector("#next-bike").addEventListener("click", function() {

    let newIndex = currentBikeIndex + 1;

    if (newIndex >= bikeList.length) {
        newIndex = 0;
    }

    displayBike(newIndex);

});


