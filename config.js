// Menu configuration
const menuItems = ['Snake Game', 'Ringtones', 'Messages', 'Phone'];

// Ringtones list
const ringtones = [
    { name: 'Ringtone 1', file: 'ringtones/1.mp3' },
    { name: 'Ringtone 2', file: 'ringtones/2.mp3' },
    { name: 'Ringtone 3', file: 'ringtones/3.mp3' },
    { name: 'Ringtone 4', file: 'ringtones/4.mp3' }
];

// Default contacts
const defaultContacts = [
    'Mom',
    'Dad',
    'Friend',
    'Work'
];

// T9 keyboard mapping (multi-tap)
const T9_KEYS = {
    '0': [' ', '0'],
    '1': ['.', ',', '?', '!', '1'],
    '2': ['A', 'B', 'C', '2'],
    '3': ['D', 'E', 'F', '3'],
    '4': ['G', 'H', 'I', '4'],
    '5': ['J', 'K', 'L', '5'],
    '6': ['M', 'N', 'O', '6'],
    '7': ['P', 'Q', 'R', 'S', '7'],
    '8': ['T', 'U', 'V', '8'],
    '9': ['W', 'X', 'Y', 'Z', '9']
};

// Text constants
const TEXT = {
    MENU: 'MENU',
    PRESS_MENU: 'PRESS MENU',
    RINGTONES: 'RINGTONES',
    PHONE: 'PHONE',
    MESSAGES: 'MESSAGES',
    NEW_CONTACT: 'NEW CONTACT',
    CONTACTS: 'CONTACTS',
    TO: 'TO:',
    MESSAGE: 'MESSAGE:',
    PLAYING: 'PLAYING',
    CALLING: 'CALLING',
    SENDING: 'SENDING',
    SENT: 'SENT!',
    GAME_OVER: 'GAME OVER',
    SCORE: 'SCORE:'
};

// Grid dimensions
const GRID = {
    ROWS: 48,
    COLS: 84
};

// Bar configurations for status icons
const SIGNAL_BAR_HEIGHTS = [6, 5, 3, 2]; // Top to bottom: tallest to shortest
const BATTERY_BAR_HEIGHTS = [6, 5, 3, 2]; // Top to bottom: tallest to shortest
const BAR_WIDTH = 3;
