const MORSE_TABLE = {
    'a': '.-', 'b': '-...', 'c': '-.-.', 'd': '-..', 'e': '.', 'f': '..-.',
    'g': '--.', 'h': '....', 'i': '..', 'j': '.---', 'k': '-.-', 'l': '.-..',
    'm': '--', 'n': '-.', 'o': '---', 'p': '.--.', 'q': '--.-', 'r': '.-.',
    's': '...', 't': '-', 'u': '..-', 'v': '...-', 'w': '.--', 'x': '-..-',
    'y': '-.--', 'z': '--..', '0': '-----', '1': '.----', '2': '..---',
    '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...',
    '8': '---..', '9': '----.', ' ': '/' 
};

function encodeToMorse(text) {
    return text
        .toLowerCase()
        .split('')
        .map(ch => MORSE_TABLE[ch] || ch)
        .join(' ');
}

const input = document.getElementById('inputText');
const output = document.getElementById('output');
const encodeBtn = document.getElementById('encodeBtn');

encodeBtn.addEventListener('click', () => {
    const value = input.value.trim();
    if (!value) {
        output.textContent = '';
        return;
    }
    output.textContent = encodeToMorse(value);
});



const flag = '.-.. --- -.-. .- - .. --- -. / .----';

function emitSignal() { return flag; }



const UNIT_MS = 90;
function playMorse(morse) {
    if (!morse) return;
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const gain = ctx.createGain();
    gain.gain.value = 0.2;
    gain.connect(ctx.destination);

    let t = ctx.currentTime;
    const dot = UNIT_MS / 1000;
    const dash = 3 * dot;
    const intra = dot;
    const interChar = 3 * dot;
    const interWord = 7 * dot;

    function tone(duration) {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = 440;
        osc.connect(gain);
        osc.start(t);
        osc.stop(t + duration);
        t += duration;
    }

    function silence(duration) { t += duration; }

    const words = morse.trim().split('/');
    words.forEach((word, wi) => {
        const letters = word.trim().split(/\s+/);
        letters.forEach((letter, li) => {
            for (const symbol of letter) {
                if (symbol === '.') { tone(dot); }
                else if (symbol === '-') { tone(dash); }
                silence(intra);
            }
            t -= intra;
            if (li < letters.length - 1) silence(interChar);
        });
        if (wi < words.length - 1) silence(interWord);
    });
}

const playBtn = document.getElementById('playBtn');
playBtn.addEventListener('click', () => {
    const text = input.value.trim();
    const morse = text ? encodeToMorse(text) : flag;
    output.textContent = morse;
    playMorse(morse);
});

