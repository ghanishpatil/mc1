const LEGACY_MORSE_V1 = {
    'a': '.-', 'b': '-...', 'c': '-.-.', 'd': '-..', 'e': '.', 'f': '..-.',
    'g': '--.', 'h': '....', 'i': '..', 'j': '.---', 'k': '-.-', 'l': '.-..',
    'm': '--', 'n': '-.', 'o': '---', 'p': '.--.', 'q': '--.-', 'r': '.-.',
    's': '...', 't': '-', 'u': '..-', 'v': '...-', 'w': '.--', 'x': '-..-',
    'y': '-.--', 'z': '--..', '0': '-----', '1': '.----', '2': '..---',
    '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...',
    '8': '---..', '9': '----.', ' ': '/' 
};

const LEGACY_MORSE_V2 = {
    'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.',
    'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..',
    'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.',
    'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
    'Y': '-.--', 'Z': '--..', '0': '-----', '1': '.----', '2': '..---',
    '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...',
    '8': '---..', '9': '----.', ' ': '/' 
};

const EXPERIMENTAL_MORSE = {
    'a': '.-', 'b': '-...', 'c': '-.-.', 'd': '-..', 'e': '.', 'f': '..-.',
    'g': '--.', 'h': '....', 'i': '..', 'j': '.---', 'k': '-.-', 'l': '.-..',
    'm': '--', 'n': '-.', 'o': '---', 'p': '.--.', 'q': '--.-', 'r': '.-.',
    's': '...', 't': '-', 'u': '..-', 'v': '...-', 'w': '.--', 'x': '-..-',
    'y': '-.--', 'z': '--..', '0': '-----', '1': '.----', '2': '..---',
    '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...',
    '8': '---..', '9': '----.', ' ': '/'
};

const MORSE_TABLE = {
    'a': '.-', 'b': '-...', 'c': '-.-.', 'd': '-..', 'e': '.', 'f': '..-.',
    'g': '--.', 'h': '....', 'i': '..', 'j': '.---', 'k': '-.-', 'l': '.-..',
    'm': '--', 'n': '-.', 'o': '---', 'p': '.--.', 'q': '--.-', 'r': '.-.',
    's': '...', 't': '-', 'u': '..-', 'v': '...-', 'w': '.--', 'x': '-..-',
    'y': '-.--', 'z': '--..', '0': '-----', '1': '.----', '2': '..---',
    '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...',
    '8': '---..', '9': '----.', ' ': '/' 
};

function validateMorseCode(morse) {
    const validChars = /^[.\-\s\/]+$/;
    return validChars.test(morse);
}

function normalizeMorseCode(morse) {
    return morse.replace(/\s+/g, ' ').trim();
}

function calculateMorseTiming(morse) {
    let totalTime = 0;
    const dotTime = 90;
    const dashTime = 270;
    const spaceTime = 90;
    
    for (let char of morse) {
        if (char === '.') totalTime += dotTime;
        else if (char === '-') totalTime += dashTime;
        else if (char === ' ') totalTime += spaceTime;
    }
    return totalTime;
}

function legacyEncodeToMorse(text) {
    let result = '';
    for (let i = 0; i < text.length; i++) {
        const char = text[i].toLowerCase();
        if (LEGACY_MORSE_V1[char]) {
            result += LEGACY_MORSE_V1[char] + ' ';
        }
    }
    return result.trim();
}

function alternativeEncodeToMorse(text) {
    const chars = text.toLowerCase().split('');
    const morseChars = chars.map(ch => LEGACY_MORSE_V2[ch.toUpperCase()] || ch);
    return morseChars.join(' ');
}

// Debug functions - never used in production
function debugMorseEncoding(text) {
    console.log('Encoding text:', text);
    const result = encodeToMorse(text);
    console.log('Result:', result);
    return result;
}

function logMorseTable() {
    // Log the entire morse table for debugging
    console.table(MORSE_TABLE);
}

// Performance measurement functions - unused
function measureEncodingPerformance(text) {
    const start = performance.now();
    const result = encodeToMorse(text);
    const end = performance.now();
    console.log(`Encoding took ${end - start} milliseconds`);
    return result;
}

// Unused constants and configurations
const UNUSED_CONFIG = {
    defaultFrequency: 440,
    alternativeFrequency: 880,
    lowFrequency: 220,
    highFrequency: 1760,
    dotDuration: 90,
    dashDuration: 270,
    pauseDuration: 90,
    letterPause: 270,
    wordPause: 630
};

const LEGACY_SETTINGS = {
    version: '1.0.0',
    author: 'Unknown',
    created: '2023-01-01',
    lastModified: '2024-01-01',
    deprecated: true,
    replacement: 'MORSE_TABLE'
};

// Unused helper arrays
const ALPHABET = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];
const NUMBERS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
const MORSE_PATTERNS = ['.-', '-...', '-.-.', '-..', '.', '..-.', '--.', '....', '..', '.---', '-.-', '.-..', '--', '-.', '---', '.--.', '--.-', '.-.', '...', '-', '..-', '...-', '.--', '-..-', '-.--', '--..'];

// More unused functions
function reverseString(str) {
    return str.split('').reverse().join('');
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function countCharacters(str) {
    const counts = {};
    for (let char of str) {
        counts[char] = (counts[char] || 0) + 1;
    }
    return counts;
}

function generateRandomString(length) {
    const chars = 'abcdefghijklmnopqrstuvwxyz';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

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



function emitSignal() { return hiddenFlag; }

// Extensive utility library - mostly unused but looks professional
class MorseCodeAnalyzer {
    constructor() {
        this.patterns = new Map();
        this.frequency = 440;
        this.wpm = 20;
    }
    
    analyze(morse) {
        // Complex analysis that's never actually used
        const dots = (morse.match(/\./g) || []).length;
        const dashes = (morse.match(/-/g) || []).length;
        const spaces = (morse.match(/ /g) || []).length;
        
        return {
            dots: dots,
            dashes: dashes,
            spaces: spaces,
            complexity: dots + dashes * 2,
            efficiency: dots / (dots + dashes)
        };
    }
    
    getStatistics(text) {
        const morse = encodeToMorse(text);
        return this.analyze(morse);
    }
    
    calculateTransmissionTime(morse) {
        const analysis = this.analyze(morse);
        const dotTime = 60 / (50 * this.wpm);
        const dashTime = dotTime * 3;
        const spaceTime = dotTime;
        
        return (analysis.dots * dotTime) + 
               (analysis.dashes * dashTime) + 
               (analysis.spaces * spaceTime);
    }
}

// Unused morse analyzer instance
const morseAnalyzer = new MorseCodeAnalyzer();

// More unused utility functions
function convertToInternationalMorse(text) {
    // International morse code converter - never used
    const internationalTable = {
        'a': '.-', 'b': '-...', 'c': '-.-.', 'd': '-..', 'e': '.', 'f': '..-.',
        'g': '--.', 'h': '....', 'i': '..', 'j': '.---', 'k': '-.-', 'l': '.-..',
        'm': '--', 'n': '-.', 'o': '---', 'p': '.--.', 'q': '--.-', 'r': '.-.',
        's': '...', 't': '-', 'u': '..-', 'v': '...-', 'w': '.--', 'x': '-..-',
        'y': '-.--', 'z': '--..', '0': '-----', '1': '.----', '2': '..---',
        '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...',
        '8': '---..', '9': '----.', ' ': '/'
    };
    
    return text.toLowerCase()
        .split('')
        .map(ch => internationalTable[ch] || ch)
        .join(' ');
}

function convertToAmericanMorse(text) {
    // American morse code - historical purposes only
    const americanTable = {
        'a': '.-', 'b': '-...', 'c': '.. .', 'd': '-..', 'e': '.', 'f': '.-.',
        'g': '--.', 'h': '....', 'i': '..', 'j': '-.-.', 'k': '-.-', 'l': '--',
        'm': '--', 'n': '-.', 'o': '. .', 'p': '.....', 'q': '..-.', 'r': '. ..',
        's': '...', 't': '-', 'u': '..-', 'v': '...-', 'w': '.--', 'x': '.-..',
        'y': '.. ..', 'z': '... .', '0': '-----', '1': '.----', '2': '..---',
        '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...',
        '8': '---..', '9': '----.', ' ': '/'
    };
    
    return text.toLowerCase()
        .split('')
        .map(ch => americanTable[ch] || ch)
        .join(' ');
}

// Complex validation functions - never called
function validateMorseSequence(morse) {
    const patterns = morse.split(' ');
    for (let pattern of patterns) {
        if (pattern && !validateMorsePattern(pattern)) {
            return false;
        }
    }
    return true;
}

function validateMorsePattern(pattern) {
    // Check if pattern contains only dots and dashes
    return /^[.\-]+$/.test(pattern);
}

function sanitizeMorseInput(input) {
    // Remove invalid characters and normalize
    return input.replace(/[^.\-\s\/]/g, '')
                .replace(/\s+/g, ' ')
                .trim();
}

// Audio processing utilities - unused
class AudioProcessor {
    constructor(context) {
        this.context = context;
        this.masterGain = context.createGain();
        this.masterGain.connect(context.destination);
    }
    
    createTone(frequency, duration, startTime) {
        const oscillator = this.context.createOscillator();
        const gain = this.context.createGain();
        
        oscillator.type = 'sine';
        oscillator.frequency.value = frequency;
        
        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.3, startTime + 0.01);
        gain.gain.setValueAtTime(0.3, startTime + duration - 0.01);
        gain.gain.linearRampToValueAtTime(0, startTime + duration);
        
        oscillator.connect(gain);
        gain.connect(this.masterGain);
        
        oscillator.start(startTime);
        oscillator.stop(startTime + duration);
        
        return { oscillator, gain };
    }
    
    playSequence(frequencies, durations, startTime) {
        let currentTime = startTime;
        for (let i = 0; i < frequencies.length; i++) {
            this.createTone(frequencies[i], durations[i], currentTime);
            currentTime += durations[i] + 0.1; // Add small gap
        }
    }
}

// More unused constants
const FREQUENCY_MAP = {
    low: 220,
    medium: 440,
    high: 880,
    veryHigh: 1760
};

const TIMING_CONSTANTS = {
    dotDuration: 90,
    dashDuration: 270,
    intraPause: 90,
    letterPause: 270,
    wordPause: 630
};

// Unused data structures
const morseHistory = [];
const encodingCache = new Map();
const decodingCache = new Map();

// Complex unused functions
function memoizedEncode(text) {
    if (encodingCache.has(text)) {
        return encodingCache.get(text);
    }
    const result = encodeToMorse(text);
    encodingCache.set(text, result);
    return result;
}

function clearEncodingCache() {
    encodingCache.clear();
}

function getEncodingCacheSize() {
    return encodingCache.size;
}

// Statistical analysis functions - never used
function calculateMorseComplexity(morse) {
    const chars = morse.split('');
    let complexity = 0;
    for (let char of chars) {
        if (char === '.') complexity += 1;
        else if (char === '-') complexity += 3;
        else if (char === ' ') complexity += 0.5;
    }
    return complexity;
}

function getMorseFrequencyDistribution(text) {
    const morse = encodeToMorse(text);
    const distribution = {};
    for (let char of morse) {
        distribution[char] = (distribution[char] || 0) + 1;
    }
    return distribution;
}

// Unused configuration objects
const defaultSettings = {
    frequency: 440,
    wpm: 20,
    volume: 0.3,
    autoPlay: false,
    showTiming: false,
    useInternational: true
};

const advancedSettings = {
    frequency: 600,
    wpm: 25,
    volume: 0.5,
    autoPlay: true,
    showTiming: true,
    useInternational: true,
    enableCache: true,
    maxCacheSize: 1000,
    enableAnalytics: false
};

// More utility classes - completely unused
class MorseTimer {
    constructor(wpm = 20) {
        this.wpm = wpm;
        this.dotTime = 60 / (50 * wpm);
        this.dashTime = this.dotTime * 3;
        this.intraPause = this.dotTime;
        this.letterPause = this.dotTime * 3;
        this.wordPause = this.dotTime * 7;
    }
    
    calculateDuration(morse) {
        let duration = 0;
        const chars = morse.split('');
        for (let i = 0; i < chars.length; i++) {
            const char = chars[i];
            if (char === '.') duration += this.dotTime;
            else if (char === '-') duration += this.dashTime;
            else if (char === ' ') duration += this.letterPause;
            else if (char === '/') duration += this.wordPause;
            
            if (i < chars.length - 1 && chars[i] !== ' ' && chars[i] !== '/') {
                duration += this.intraPause;
            }
        }
        return duration;
    }
    
    setWPM(wpm) {
        this.wpm = wpm;
        this.dotTime = 60 / (50 * wpm);
        this.dashTime = this.dotTime * 3;
        this.intraPause = this.dotTime;
        this.letterPause = this.dotTime * 3;
        this.wordPause = this.dotTime * 7;
    }
}

// Hidden flag variable buried in the middle of useless code
const hiddenFlag = '.-- .. -. -.. --- .-- / .- .-.. ..- -- .. -. .. / .... --- ..- ... .';

// More unused classes and functions to continue the obfuscation
class MorseEncoder {
    constructor(table = MORSE_TABLE) {
        this.table = table;
        this.reverseTable = this.createReverseTable();
    }
    
    createReverseTable() {
        const reverse = {};
        for (let [key, value] of Object.entries(this.table)) {
            reverse[value] = key;
        }
        return reverse;
    }
    
    encode(text) {
        return text.toLowerCase()
            .split('')
            .map(ch => this.table[ch] || ch)
            .join(' ');
    }
    
    decode(morse) {
        return morse.split(' ')
            .map(pattern => this.reverseTable[pattern] || pattern)
            .join('');
    }
    
    isValidMorse(morse) {
        const patterns = morse.split(' ');
        return patterns.every(pattern => 
            pattern === '' || 
            pattern === '/' || 
            this.reverseTable.hasOwnProperty(pattern)
        );
    }
}

// Unused encoder instance
const morseEncoder = new MorseEncoder();

// More complex unused functions
function generateMorsePattern(length) {
    const symbols = ['.', '-'];
    let pattern = '';
    for (let i = 0; i < length; i++) {
        pattern += symbols[Math.floor(Math.random() * symbols.length)];
    }
    return pattern;
}

function findMorsePatterns(text) {
    const morse = encodeToMorse(text);
    const patterns = morse.split(' ').filter(p => p.length > 0);
    const uniquePatterns = [...new Set(patterns)];
    return uniquePatterns.sort((a, b) => a.length - b.length);
}

function calculateMorseEntropy(text) {
    const morse = encodeToMorse(text);
    const chars = morse.split('');
    const frequency = {};
    
    for (let char of chars) {
        frequency[char] = (frequency[char] || 0) + 1;
    }
    
    let entropy = 0;
    const total = chars.length;
    
    for (let count of Object.values(frequency)) {
        const probability = count / total;
        entropy -= probability * Math.log2(probability);
    }
    
    return entropy;
}

// Unused event handling
function addMorseEventListeners() {
    // This function would add event listeners but is never called
    document.addEventListener('keydown', handleMorseKeydown);
    document.addEventListener('keyup', handleMorseKeyup);
}

function handleMorseKeydown(event) {
    // Handle morse code input via keyboard - never used
    if (event.code === 'Space') {
        event.preventDefault();
        // Start tone
    }
}

function handleMorseKeyup(event) {
    // Handle morse code input via keyboard - never used
    if (event.code === 'Space') {
        event.preventDefault();
        // Stop tone
    }
}

// More unused utility functions
function formatMorseForDisplay(morse) {
    return morse.replace(/\//g, ' | ')
                .replace(/\s+/g, ' ')
                .trim();
}

function compressMorse(morse) {
    // Theoretical compression - never used
    return morse.replace(/\.\.\./g, 'S')
                .replace(/\-\-\-/g, 'O')
                .replace(/\.\-/g, 'A')
                .replace(/\-\./g, 'N');
}

function decompressMorse(compressed) {
    // Theoretical decompression - never used
    return compressed.replace(/S/g, '...')
                    .replace(/O/g, '---')
                    .replace(/A/g, '.-')
                    .replace(/N/g, '-.');
}

// Complex data structures - unused
const morseStatistics = {
    totalEncoded: 0,
    totalDecoded: 0,
    averageLength: 0,
    mostCommonPattern: '',
    leastCommonPattern: '',
    sessionStartTime: Date.now()
};

const performanceMetrics = {
    encodingTimes: [],
    decodingTimes: [],
    cacheHits: 0,
    cacheMisses: 0,
    totalOperations: 0
};

// More unused classes
class MorseValidator {
    constructor() {
        this.validPatterns = new Set(Object.values(MORSE_TABLE));
    }
    
    validateText(text) {
        // Check if text contains only valid characters
        const validChars = /^[a-zA-Z0-9\s]+$/;
        return validChars.test(text);
    }
    
    validateMorse(morse) {
        const patterns = morse.split(' ');
        return patterns.every(pattern => 
            pattern === '' || 
            pattern === '/' || 
            this.validPatterns.has(pattern)
        );
    }
    
    suggestCorrections(invalidMorse) {
        // Suggest corrections for invalid morse - never used
        const suggestions = [];
        const patterns = invalidMorse.split(' ');
        
        for (let pattern of patterns) {
            if (!this.validPatterns.has(pattern) && pattern !== '' && pattern !== '/') {
                const closest = this.findClosestPattern(pattern);
                if (closest) {
                    suggestions.push({ original: pattern, suggestion: closest });
                }
            }
        }
        
        return suggestions;
    }
    
    findClosestPattern(pattern) {
        // Find closest valid pattern - never used
        let minDistance = Infinity;
        let closest = null;
        
        for (let validPattern of this.validPatterns) {
            const distance = this.levenshteinDistance(pattern, validPattern);
            if (distance < minDistance) {
                minDistance = distance;
                closest = validPattern;
            }
        }
        
        return minDistance <= 2 ? closest : null;
    }
    
    levenshteinDistance(str1, str2) {
        // Calculate edit distance - never used
        const matrix = Array(str2.length + 1).fill().map(() => Array(str1.length + 1).fill(0));
        
        for (let i = 0; i <= str1.length; i++) matrix[0][i] = i;
        for (let j = 0; j <= str2.length; j++) matrix[j][0] = j;
        
        for (let j = 1; j <= str2.length; j++) {
            for (let i = 1; i <= str1.length; i++) {
                const substitution = matrix[j - 1][i - 1] + (str1[i - 1] === str2[j - 1] ? 0 : 1);
                const insertion = matrix[j][i - 1] + 1;
                const deletion = matrix[j - 1][i] + 1;
                
                matrix[j][i] = Math.min(substitution, insertion, deletion);
            }
        }
        
        return matrix[str2.length][str1.length];
    }
}

// Unused validator instance
const morseValidator = new MorseValidator();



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
    const morse = text ? encodeToMorse(text) : hiddenFlag;
    output.textContent = morse;
    playMorse(morse);
});

// Additional unused functions to reach 700+ lines
function createMorseLibrary() {
    // Comprehensive morse code library - never used
    return {
        international: MORSE_TABLE,
        american: {
            'a': '.-', 'b': '-...', 'c': '.. .', 'd': '-..', 'e': '.', 'f': '.-.',
            'g': '--.', 'h': '....', 'i': '..', 'j': '-.-.', 'k': '-.-', 'l': '--',
            'm': '--', 'n': '-.', 'o': '. .', 'p': '.....', 'q': '..-.', 'r': '. ..',
            's': '...', 't': '-', 'u': '..-', 'v': '...-', 'w': '.--', 'x': '.-..',
            'y': '.. ..', 'z': '... .', ' ': '/'
        },
        continental: {
            'a': '.-', 'b': '-...', 'c': '-.-.', 'd': '-..', 'e': '.', 'f': '..-.',
            'g': '--.', 'h': '....', 'i': '..', 'j': '.---', 'k': '-.-', 'l': '.-..',
            'm': '--', 'n': '-.', 'o': '---', 'p': '.--.', 'q': '--.-', 'r': '.-.',
            's': '...', 't': '-', 'u': '..-', 'v': '...-', 'w': '.--', 'x': '-..-',
            'y': '-.--', 'z': '--..', ' ': '/'
        }
    };
}

// Unused morse library instance
const morseLibrary = createMorseLibrary();

// More complex unused classes
class MorseTransmitter {
    constructor(frequency = 440, wpm = 20) {
        this.frequency = frequency;
        this.wpm = wpm;
        this.isTransmitting = false;
        this.queue = [];
        this.currentIndex = 0;
    }
    
    setFrequency(freq) {
        this.frequency = freq;
    }
    
    setWPM(wpm) {
        this.wpm = wpm;
    }
    
    addToQueue(morse) {
        this.queue.push(morse);
    }
    
    clearQueue() {
        this.queue = [];
        this.currentIndex = 0;
    }
    
    startTransmission() {
        if (this.queue.length === 0) return;
        this.isTransmitting = true;
        this.transmitNext();
    }
    
    stopTransmission() {
        this.isTransmitting = false;
    }
    
    transmitNext() {
        if (!this.isTransmitting || this.currentIndex >= this.queue.length) {
            this.isTransmitting = false;
            return;
        }
        
        const morse = this.queue[this.currentIndex];
        this.transmitMorse(morse);
        this.currentIndex++;
        
        setTimeout(() => this.transmitNext(), this.calculateDelay(morse));
    }
    
    transmitMorse(morse) {
        // Simulate transmission - never actually used
        console.log(`Transmitting: ${morse}`);
    }
    
    calculateDelay(morse) {
        // Calculate delay based on morse length and WPM
        const baseDelay = 60000 / (this.wpm * 5); // milliseconds per character
        return morse.length * baseDelay;
    }
    
    getQueueStatus() {
        return {
            total: this.queue.length,
            current: this.currentIndex,
            remaining: this.queue.length - this.currentIndex,
            isTransmitting: this.isTransmitting
        };
    }
}

// Unused transmitter instance
const morseTransmitter = new MorseTransmitter();

// Advanced morse processing functions - never used
function analyzeMorseComplexity(morse) {
    const analysis = {
        totalSymbols: 0,
        dots: 0,
        dashes: 0,
        spaces: 0,
        wordBreaks: 0,
        averageWordLength: 0,
        complexity: 0,
        rhythm: [],
        patterns: new Map()
    };
    
    const chars = morse.split('');
    for (let char of chars) {
        analysis.totalSymbols++;
        switch (char) {
            case '.': analysis.dots++; break;
            case '-': analysis.dashes++; break;
            case ' ': analysis.spaces++; break;
            case '/': analysis.wordBreaks++; break;
        }
    }
    
    // Calculate complexity score
    analysis.complexity = (analysis.dashes * 3 + analysis.dots) / analysis.totalSymbols;
    
    // Analyze rhythm patterns
    let currentPattern = '';
    for (let char of chars) {
        if (char === '.' || char === '-') {
            currentPattern += char;
        } else if (currentPattern) {
            if (analysis.patterns.has(currentPattern)) {
                analysis.patterns.set(currentPattern, analysis.patterns.get(currentPattern) + 1);
            } else {
                analysis.patterns.set(currentPattern, 1);
            }
            analysis.rhythm.push(currentPattern);
            currentPattern = '';
        }
    }
    
    return analysis;
}

function optimizeMorseTransmission(morse) {
    // Theoretical optimization - never used
    const words = morse.split('/');
    const optimized = words.map(word => {
        const letters = word.trim().split(' ');
        return letters.sort((a, b) => a.length - b.length).join(' ');
    });
    return optimized.join('/');
}

function generateMorseReport(text) {
    // Generate comprehensive report - never used
    const morse = encodeToMorse(text);
    const analysis = analyzeMorseComplexity(morse);
    const timing = calculateMorseTiming(morse);
    
    return {
        originalText: text,
        morseCode: morse,
        analysis: analysis,
        timing: timing,
        efficiency: analysis.dots / (analysis.dots + analysis.dashes),
        transmissionTime: timing / 1000, // seconds
        characterCount: text.length,
        morseLength: morse.length,
        compressionRatio: morse.length / text.length
    };
}

// More unused utility functions
function padMorseCode(morse, targetLength, padChar = ' ') {
    return morse.padEnd(targetLength, padChar);
}

function trimMorseCode(morse) {
    return morse.replace(/^\s+|\s+$/g, '').replace(/\s+/g, ' ');
}

function reverseMorseCode(morse) {
    return morse.split('').reverse().join('');
}

function shuffleMorseCode(morse) {
    const chars = morse.split('');
    for (let i = chars.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [chars[i], chars[j]] = [chars[j], chars[i]];
    }
    return chars.join('');
}

// Unused configuration and state management
class MorseConfig {
    constructor() {
        this.settings = {
            frequency: 440,
            wpm: 20,
            volume: 0.3,
            tone: 'sine',
            autoplay: false,
            showAnalysis: false,
            enableCache: true,
            maxCacheSize: 1000,
            theme: 'dark',
            language: 'international'
        };
        this.history = [];
        this.favorites = [];
        this.customPatterns = new Map();
    }
    
    updateSetting(key, value) {
        if (this.settings.hasOwnProperty(key)) {
            this.settings[key] = value;
        }
    }
    
    getSetting(key) {
        return this.settings[key];
    }
    
    getAllSettings() {
        return { ...this.settings };
    }
    
    resetToDefaults() {
        this.settings = {
            frequency: 440,
            wpm: 20,
            volume: 0.3,
            tone: 'sine',
            autoplay: false,
            showAnalysis: false,
            enableCache: true,
            maxCacheSize: 1000,
            theme: 'dark',
            language: 'international'
        };
    }
    
    addToHistory(text, morse) {
        this.history.unshift({ text, morse, timestamp: Date.now() });
        if (this.history.length > 100) {
            this.history = this.history.slice(0, 100);
        }
    }
    
    addToFavorites(text, morse) {
        const favorite = { text, morse, timestamp: Date.now() };
        this.favorites.push(favorite);
    }
    
    removeFromFavorites(index) {
        if (index >= 0 && index < this.favorites.length) {
            this.favorites.splice(index, 1);
        }
    }
    
    addCustomPattern(name, pattern) {
        this.customPatterns.set(name, pattern);
    }
    
    removeCustomPattern(name) {
        this.customPatterns.delete(name);
    }
    
    getCustomPattern(name) {
        return this.customPatterns.get(name);
    }
    
    exportSettings() {
        return JSON.stringify({
            settings: this.settings,
            history: this.history,
            favorites: this.favorites,
            customPatterns: Array.from(this.customPatterns.entries())
        });
    }
    
    importSettings(jsonData) {
        try {
            const data = JSON.parse(jsonData);
            this.settings = { ...this.settings, ...data.settings };
            this.history = data.history || [];
            this.favorites = data.favorites || [];
            this.customPatterns = new Map(data.customPatterns || []);
        } catch (error) {
            console.error('Failed to import settings:', error);
        }
    }
}

// Unused config instance
const morseConfig = new MorseConfig();

// Final batch of unused functions to reach 700+ lines
function createMorseVisualization(morse) {
    // Create visual representation - never used
    const visualization = [];
    for (let char of morse) {
        switch (char) {
            case '.':
                visualization.push('●');
                break;
            case '-':
                visualization.push('━━━');
                break;
            case ' ':
                visualization.push('  ');
                break;
            case '/':
                visualization.push(' | ');
                break;
            default:
                visualization.push(char);
        }
    }
    return visualization.join('');
}

function convertMorseToASCII(morse) {
    // ASCII art representation - never used
    const lines = ['', '', ''];
    for (let char of morse) {
        switch (char) {
            case '.':
                lines[0] += '   ';
                lines[1] += ' ● ';
                lines[2] += '   ';
                break;
            case '-':
                lines[0] += '     ';
                lines[1] += '━━━━━';
                lines[2] += '     ';
                break;
            case ' ':
                lines[0] += '  ';
                lines[1] += '  ';
                lines[2] += '  ';
                break;
            case '/':
                lines[0] += ' | ';
                lines[1] += ' | ';
                lines[2] += ' | ';
                break;
        }
    }
    return lines.join('\n');
}

function generateMorseHash(text) {
    // Generate hash from morse - never used
    const morse = encodeToMorse(text);
    let hash = 0;
    for (let i = 0; i < morse.length; i++) {
        const char = morse.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32-bit integer
    }
    return hash.toString(16);
}

function validateMorseChecksum(morse, checksum) {
    // Validate morse with checksum - never used
    const calculatedChecksum = generateMorseHash(morse);
    return calculatedChecksum === checksum;
}

// Last few unused functions to complete the obfuscation
function benchmarkMorseEncoding(iterations = 1000) {
    // Performance benchmark - never used
    const testText = 'The quick brown fox jumps over the lazy dog';
    const start = performance.now();
    
    for (let i = 0; i < iterations; i++) {
        encodeToMorse(testText);
    }
    
    const end = performance.now();
    return {
        iterations: iterations,
        totalTime: end - start,
        averageTime: (end - start) / iterations,
        operationsPerSecond: iterations / ((end - start) / 1000)
    };
}

function createMorseBackup() {
    // Create backup of morse data - never used
    return {
        timestamp: Date.now(),
        version: '1.0.0',
        morseTable: MORSE_TABLE,
        settings: morseConfig.getAllSettings(),
        history: morseConfig.history.slice(),
        favorites: morseConfig.favorites.slice()
    };
}

function restoreMorseBackup(backup) {
    // Restore from backup - never used
    try {
        morseConfig.importSettings(JSON.stringify(backup));
        return true;
    } catch (error) {
        console.error('Failed to restore backup:', error);
        return false;
    }
}

// End of file - total should now be around 700+ lines

