function music(filename) {

    let audio = new Audio(filename);
    audio.play()

}


function main() {

    const audioFiles = [
        "./assets/sound/24.mp3",
        "./assets/sound/29.mp3",
        "./assets/sound/36.mp3",
        "./assets/sound/41.mp3",
        "./assets/sound/48.mp3",
        "./assets/sound/53.mp3",
        "./assets/sound/60.mp3",
        "./assets/sound/64.mp3",
        "./assets/sound/65.mp3",
        "./assets/sound/69.mp3",
        "./assets/sound/72.mp3",
        "./assets/sound/77.mp3",
        "./assets/sound/79.mp3",
        "./assets/sound/84.mp3",
        "./assets/sound/96.mp3"
    ];

const keyMap = [
    "q","w","e","r","t","y","u","i","o","p",
    "1","2","3","4"
];

let allKeys = document.querySelectorAll(".key-all");

document.body.addEventListener("keydown", (e) => {
    if (e.repeat) return;

    let index = keyMap.indexOf(e.key);
    if (index !== -1) {
        let audio = new Audio(audioFiles[index]);
        audio.play();

        let keyDiv = allKeys[index].querySelector(".key");
        keyDiv.classList.add("act-key");
    }
});

document.body.addEventListener("keyup", (e) => {
    let index = keyMap.indexOf(e.key);
    if (index !== -1) {

        let keyDiv = allKeys[index].querySelector(".key");
        keyDiv.classList.remove("act-key");
    }
});


}
main()