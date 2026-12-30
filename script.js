

/* =================================
   PAGE ELEMENTS
================================= */

const welcome = document.getElementById("welcome");
const mailPage = document.getElementById("mailPage");
const flowerPage = document.getElementById("flowerPage");

const playBtn = document.getElementById("playBtn");

const envelope = document.getElementById("envelope");
const letterPreview = document.getElementById("letterPreview");
const mailHint = document.getElementById("mailHint");
const nextLetter = document.getElementById("nextLetter");

const boy = document.getElementById("boy");
const speechBubble = document.getElementById("speechBubble");
const bouquet = document.getElementById("bouquet");
const finalMessage = document.getElementById("finalMessage");


/* =================================
   PAGE TRANSITION
================================= */

function showPage(current, next) {

    current.classList.remove("active");

    setTimeout(() => {

        next.classList.add("active");

    }, 250);

}


/* =================================
   AUDIO INITIALIZATION
================================= */

let audioContext = null;

function initializeAudio() {

    if (!audioContext) {

        const AudioContextClass =
            window.AudioContext ||
            window.webkitAudioContext;

        if (AudioContextClass) {
            audioContext = new AudioContextClass();
        }

    }

    if (
        audioContext &&
        audioContext.state === "suspended"
    ) {

        audioContext.resume();

    }

}


/* =================================
   BOUQUET MOVEMENT SOUND
================================= */

function playBouquetSound() {

    if (!audioContext) return;

    const duration = 1.1;

    const sampleRate = audioContext.sampleRate;

    const buffer = audioContext.createBuffer(
        1,
        sampleRate * duration,
        sampleRate
    );

    const data = buffer.getChannelData(0);


    // Create soft rustling noise

    for (let i = 0; i < data.length; i++) {

        const fade = Math.pow(
            1 - i / data.length,
            1.5
        );

        data[i] =
            (Math.random() * 2 - 1) * fade;

    }


    const noise = audioContext.createBufferSource();

    noise.buffer = buffer;


    const filter = audioContext.createBiquadFilter();

    filter.type = "lowpass";
    filter.frequency.value = 1800;


    const gain = audioContext.createGain();

    gain.gain.setValueAtTime(
        0.001,
        audioContext.currentTime
    );

    gain.gain.linearRampToValueAtTime(
        0.12,
        audioContext.currentTime + 0.12
    );

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + duration
    );


    noise.connect(filter);

    filter.connect(gain);

    gain.connect(audioContext.destination);


    noise.start();

    noise.stop(
        audioContext.currentTime + duration
    );

}


/* =================================
   PAGE 1: PLAY BUTTON
================================= */

playBtn.addEventListener("click", () => {

    initializeAudio();

    showPage(welcome, mailPage);

});


/* =================================
   PAGE 2: ENVELOPE OPENING
================================= */

let envelopeOpened = false;

envelope.addEventListener("click", () => {

    if (envelopeOpened) return;

    envelopeOpened = true;


    // Open envelope flap

    envelope.classList.add("open");

    mailHint.textContent = "Opening your letter...";


    // Letter comes out

    setTimeout(() => {

        const front =
            envelope.querySelector(".envelope-front");

        const body =
            envelope.querySelector(".envelope-body");

        front.style.opacity = "0";

        body.style.opacity = "0.25";

        envelope.style.pointerEvents = "none";


        letterPreview.classList.add("show");


        // Red background transforms into cloudy sky

        mailPage.classList.add("sky-mode");

    }, 650);


    // Show next button

    setTimeout(() => {

        mailHint.textContent =
            "A little message, just for you.";

        nextLetter.classList.remove("hidden");

    }, 2400);

});


/* =================================
   PAGE 2: NEXT BUTTON
================================= */

nextLetter.addEventListener("click", () => {

    showPage(mailPage, flowerPage);


    // Start proposal animation

    setTimeout(() => {

        startFlowerScene();

    }, 800);

});


/* =================================
   PAGE 3: PROPOSAL ANIMATION
================================= */


let animationStarted = false;

function startFlowerScene() {

    if (animationStarted) return;

    animationStarted = true;

    const stickman = document.getElementById("stickman");
    const bouquet = document.getElementById("bouquet");
    const speechBubble = document.getElementById("speechBubble");
    const finalMessage = document.getElementById("finalMessage");

    // 1. For you
    setTimeout(() => {
        speechBubble.classList.add("show");
    }, 500);

    // 2. Stickman kneels
    setTimeout(() => {
        speechBubble.classList.remove("show");
        stickman.classList.add("kneel");
    }, 2500);

    // 3. Both arms reach forward
    setTimeout(() => {
        stickman.classList.add("offer");
        bouquet.classList.add("show");

        playBouquetSound();
    }, 4500);

    // 4. Flowers bloom
    setTimeout(() => {
        bouquet.classList.add("bloom");
    }, 6200);

    // 5. Final message
    setTimeout(() => {
        finalMessage.classList.add("show");
    }, 7800);

}
