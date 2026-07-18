let startBtn = document.getElementById("startBtn");

if (startBtn) {
    startBtn.onclick = function() {
        window.location.href = "story.html";
    };
}


let photos = [
    "images/photo2.jpg",
    "images/photo3.jpg",
    "images/photo4.jpg",
    "images/photo5.jpg",
    "images/photo6.jpg",
    "images/photo7.jpg",
    "images/photo8.jpg",
    "images/photo9.jpg",
    "images/photo10.jpg",
    "images/photo11.jpg",
    "images/photo12.jpg",
    "images/photo13.jpg",
    "images/photo14.jpg",
    "images/photo15.jpg",
    "images/photo16.jpg",
    "images/photo17.jpg",
    "images/photo18.jpg"
];

let index = 0;

let image = document.getElementById("memoryImage");

setInterval(function() {

    index++;

    if (index >= photos.length) {
        index = 0;
    }

    image.style.opacity = 0;

setTimeout(function() {
    image.src = photos[index];
    image.style.opacity = 1;
}, 1000);

}, 3000);
