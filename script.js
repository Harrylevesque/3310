// Grid state
let grid = [];
let display;

// Game state
let currentScreen = 'idle';
let menuSelected = 0;

// Snake game state
let snake = [];
let food = null;
let direction = 'right';
let nextDirection = 'right';
let gameLoop = null;
let score = 0;

// Phone state
let phoneNumber = '';

// Ringtone state
let ringtoneSelected = 0;
let ringtonePlayback = null;

// Messages state
let contacts = [...defaultContacts];
let contactSelected = 0;
let messageScreen = 'contacts'; // 'contacts', 'new_contact', 'compose'
let currentContact = '';
let messageText = '';
let currentKey = '';
let keyPressCount = 0;
let keyTimeout = null;

// Call screen with timer
let callTimer = null;
let callSeconds = 0;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initGrid();
    setupControls();
    setupFullscreen();
    drawIdleScreen();
});

// Initialize grid
function initGrid() {
    display = document.getElementById('display');
    grid = [];
    
    for (let r = 0; r < GRID.ROWS; r++) {
        const row = document.createElement('tr');
        grid[r] = [];
        for (let c = 0; c < GRID.COLS; c++) {
            const cell = document.createElement('td');
            grid[r][c] = cell;
            row.appendChild(cell);
        }
        display.appendChild(row);
    }
}

// Clear screen
function clearScreen() {
    for (let r = 0; r < GRID.ROWS; r++) {
        for (let c = 0; c < GRID.COLS; c++) {
            grid[r][c].classList.remove('on');
        }
    }
}

// Set pixel
function setPixel(row, col, on = true) {
    if (row >= 0 && row < GRID.ROWS && col >= 0 && col < GRID.COLS) {
        if (on) {
            grid[row][col].classList.add('on');
        } else {
            grid[row][col].classList.remove('on');
        }
    }
}

// Draw text (simple 5x3 pixel font)
function drawChar(char, startRow, startCol) {
    const pattern = chars[char.toUpperCase()] || chars[' '];
    for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 3; c++) {
            if (pattern[r][c]) {
                setPixel(startRow + r, startCol + c, true);
            }
        }
    }
}

// Draw text string
function drawText(text, startRow, startCol, spacing = 4) {
    let col = startCol;
    for (let i = 0; i < text.length; i++) {
        drawChar(text[i], startRow, col);
        col += spacing;
    }
}

// Draw Nokia logo
function drawNokiaLogo() {
    // Draw "NOKIA" text in the center
    const logoRow = 18;
    const logoCol = 28;
    
    drawChar('N', logoRow, logoCol);
    drawChar('O', logoRow, logoCol + 5);
    drawChar('K', logoRow, logoCol + 10);
    drawChar('I', logoRow, logoCol + 15);
    drawChar('A', logoRow, logoCol + 20);
    
    // Draw a simple connecting hands logo below
    const handRow = 26;
    const handCol = 35;
    
    // Left hand
    for (let r = 0; r < 3; r++) {
        setPixel(handRow + r, handCol, true);
    }
    setPixel(handRow + 3, handCol + 1, true);
    setPixel(handRow + 4, handCol + 2, true);
    setPixel(handRow + 5, handCol + 3, true);
    
    // Right hand
    for (let r = 0; r < 3; r++) {
        setPixel(handRow + r, handCol + 12, true);
    }
    setPixel(handRow + 3, handCol + 11, true);
    setPixel(handRow + 4, handCol + 10, true);
    setPixel(handRow + 5, handCol + 9, true);
    
    // Connection in middle
    for (let c = 4; c < 9; c++) {
        setPixel(handRow + 5, handCol + c, true);
    }
}

// Draw idle/home screen
function drawIdleScreen() {
    clearScreen();
    
    // Draw status icons
    drawStatusIcons();
    
    // Draw Nokia logo
    drawNokiaLogo();
    
    // Draw "Press MENU" text at bottom
    drawText(TEXT.PRESS_MENU, 38, 20);
}

// Draw status icons
function drawStatusIcons() {
    // Signal bars (left side) - 4 vertical bars stacked, tallest on top
    
    let startRow = 1;
    const signalStartCol = 2;
    
    for (let i = 0; i < SIGNAL_BAR_HEIGHTS.length; i++) {
        const height = SIGNAL_BAR_HEIGHTS[i];
        const width = BAR_WIDTH + (i === 0 ? 1 : 0); // Make top bar slightly wider
        
        for (let r = 0; r < height; r++) {
            for (let c = 0; c < width; c++) {
                setPixel(startRow + r, signalStartCol + c, true);
            }
        }
        startRow += height + 1; // Add gap between bars
    }
    
    // Draw antenna icon below signal bars
    const antennaRow = startRow;
    // Draw simplified antenna (smaller Y-shape)
    setPixel(antennaRow, signalStartCol, true);
    setPixel(antennaRow, signalStartCol + 3, true);
    setPixel(antennaRow + 1, signalStartCol + 1, true);
    setPixel(antennaRow + 1, signalStartCol + 2, true);
    setPixel(antennaRow + 2, signalStartCol + 1, true);
    setPixel(antennaRow + 3, signalStartCol + 1, true);
    
    // Battery bars (right side) - 4 vertical bars stacked, tallest on top, right-aligned
    startRow = 1;
    const batteryStartCol = GRID.COLS - 8; // Position battery bars with margin from right edge
    
    for (let i = 0; i < BATTERY_BAR_HEIGHTS.length; i++) {
        const height = BATTERY_BAR_HEIGHTS[i];
        const width = BAR_WIDTH + (i === 0 ? 1 : 0); // Same as signal bars
        
        for (let r = 0; r < height; r++) {
            for (let c = 0; c < width; c++) {
                setPixel(startRow + r, batteryStartCol + c, true);
            }
        }
        startRow += height + 1; // Add gap between bars
    }
    
    // Draw battery icon below bars (vertical battery)
    const batteryIconRow = startRow;
    const batteryIconCol = batteryStartCol;
    
    // Battery terminal/bump on top
    setPixel(batteryIconRow, batteryIconCol + 1, true);
    
    // Battery outline (main body)
    const batteryBodyRow = batteryIconRow + 1;
    // Top edge
    for (let c = 0; c < 4; c++) {
        setPixel(batteryBodyRow, batteryIconCol + c, true);
    }
    // Left and right edges
    for (let r = 1; r < 5; r++) {
        setPixel(batteryBodyRow + r, batteryIconCol, true);
        setPixel(batteryBodyRow + r, batteryIconCol + 3, true);
    }
    // Bottom edge
    for (let c = 0; c < 4; c++) {
        setPixel(batteryBodyRow + 5, batteryIconCol + c, true);
    }
    
    // Battery charge segments (2 horizontal bars inside)
    for (let c = 1; c < 3; c++) {
        setPixel(batteryBodyRow + 2, batteryIconCol + c, true); // Top segment
        setPixel(batteryBodyRow + 3, batteryIconCol + c, true); // Bottom segment
    }
}

// Draw menu
function drawMenu() {
    clearScreen();
    drawStatusIcons();
    drawText(TEXT.MENU, 8, 34);
    const menuStartRow = 16;
    for (let i = 0; i < menuItems.length; i++) {
        const row = menuStartRow + i * 8;
        const itemText = menuItems[i].toUpperCase();
        const textWidth = itemText.length * 4;
        const itemCol = Math.floor((GRID.COLS - textWidth) / 2);
        // Draw selection box around selected item
        if (i === menuSelected) {
            const boxLeft = itemCol - 3;
            const boxRight = itemCol + textWidth + 2;
            const boxTop = row - 1;
            const boxBottom = row + 6;
            for (let c = boxLeft; c <= boxRight; c++) {
                setPixel(boxTop, c, true);
                setPixel(boxBottom, c, true);
            }
            for (let r = boxTop; r <= boxBottom; r++) {
                setPixel(r, boxLeft, true);
                setPixel(r, boxRight, true);
            }
        }
        drawText(itemText, row, itemCol);
    }
}

// Draw Snake game
function drawSnake() {
    clearScreen();
    
    // Draw score
    drawText(TEXT.SCORE + score, 2, 2);
    
    // Draw border
    for (let c = 0; c < GRID.COLS; c++) {
        setPixel(8, c, true);
        setPixel(GRID.ROWS - 1, c, true);
    }
    for (let r = 8; r < GRID.ROWS; r++) {
        setPixel(r, 0, true);
        setPixel(r, GRID.COLS - 1, true);
    }
    
    // Draw snake
    for (let segment of snake) {
        setPixel(segment.row, segment.col, true);
    }
    
    // Draw food
    if (food) {
        setPixel(food.row, food.col, true);
    }
}

// Initialize snake game
function initSnakeGame() {
    snake = [
        { row: 24, col: 42 },
        { row: 24, col: 41 },
        { row: 24, col: 40 }
    ];
    direction = 'right';
    nextDirection = 'right';
    score = 0;
    spawnFood();
    drawSnake();
    
    if (gameLoop) clearInterval(gameLoop);
    gameLoop = setInterval(updateSnake, 150);
}

// Spawn food
function spawnFood() {
    let validPos = false;
    while (!validPos) {
        food = {
            row: Math.floor(Math.random() * (GRID.ROWS - 10)) + 9,
            col: Math.floor(Math.random() * (GRID.COLS - 2)) + 1
        };
        
        validPos = true;
        for (let segment of snake) {
            if (segment.row === food.row && segment.col === food.col) {
                validPos = false;
                break;
            }
        }
    }
}

// Update snake
function updateSnake() {
    direction = nextDirection;
    
    const head = { ...snake[0] };
    
    switch (direction) {
        case 'up':
            head.row--;
            break;
        case 'down':
            head.row++;
            break;
        case 'left':
            head.col--;
            break;
        case 'right':
            head.col++;
            break;
    }
    
    // Check collision with walls
    if (head.row <= 8 || head.row >= GRID.ROWS - 1 || head.col <= 0 || head.col >= GRID.COLS - 1) {
        gameOver();
        return;
    }
    
    // Check collision with self
    for (let segment of snake) {
        if (segment.row === head.row && segment.col === head.col) {
            gameOver();
            return;
        }
    }
    
    snake.unshift(head);
    
    // Check if food eaten
    if (head.row === food.row && head.col === food.col) {
        score++;
        spawnFood();
    } else {
        snake.pop();
    }
    
    drawSnake();
}

// Game over
function gameOver() {
    clearInterval(gameLoop);
    gameLoop = null;
    
    clearScreen();
    drawText(TEXT.GAME_OVER, 20, 20);
    drawText(TEXT.SCORE + score, 28, 25);
    
    setTimeout(() => {
        currentScreen = 'menu';
        drawMenu();
    }, 2000);
}

// Format phone number as (xxx) xxx-xxxx
function formatPhoneNumber(num) {
    const digits = num.replace(/\D/g, '').slice(0, 10);
    let formatted = '';
    if (digits.length > 0) {
        formatted += '(' + digits.slice(0, 3);
    }
    if (digits.length >= 4) {
        formatted += ') ' + digits.slice(3, 6);
    }
    if (digits.length >= 7) {
        formatted += '-' + digits.slice(6, 10);
    }
    return formatted;
}

// Draw ringtone screen
function drawRingtones() {
    clearScreen();
    drawText(TEXT.RINGTONES, 10, 15);
    const menuStartRow = 20;
    for (let i = 0; i < ringtones.length; i++) {
        const row = menuStartRow + i * 7;
        const itemText = ringtones[i].name.toUpperCase();
        const textWidth = itemText.length * 4;
        const itemCol = 12;
        // Draw selection box around selected item
        if (i === ringtoneSelected) {
            const boxLeft = itemCol - 3;
            const boxRight = itemCol + textWidth + 2;
            const boxTop = row - 1;
            const boxBottom = row + 6;
            for (let c = boxLeft; c <= boxRight; c++) {
                setPixel(boxTop, c, true);
                setPixel(boxBottom, c, true);
            }
            for (let r = boxTop; r <= boxBottom; r++) {
                setPixel(r, boxLeft, true);
                setPixel(r, boxRight, true);
            }
        }
        drawText(itemText, row, itemCol);
    }
}

// Draw phone screen
function drawPhone() {
    clearScreen();
    drawText(TEXT.PHONE, 20, 28);
    // Draw formatted number
    const numText = phoneNumber ? formatPhoneNumber(phoneNumber) : '(000) 000-0000';
    drawText(numText, 30, 5);
}

// Draw messages - contacts list
function drawMessagesContacts() {
    clearScreen();
    
    drawText(TEXT.CONTACTS, 12, 18);
    const startRow = 26;
    const visibleContacts = 4;
    const startIndex = Math.max(0, Math.min(contactSelected - 1, contacts.length - visibleContacts));
    for (let i = 0; i < Math.min(visibleContacts, contacts.length); i++) {
        const index = startIndex + i;
        const row = startRow + i * 7;
        const itemText = contacts[index].toUpperCase();
        const textWidth = itemText.length * 4;
        const itemCol = 12;
        // Draw selection box around selected item
        if (index === contactSelected) {
            const boxLeft = itemCol - 3;
            const boxRight = itemCol + textWidth + 2;
            const boxTop = row - 1;
            const boxBottom = row + 6;
            for (let c = boxLeft; c <= boxRight; c++) {
                setPixel(boxTop, c, true);
                setPixel(boxBottom, c, true);
            }
            for (let r = boxTop; r <= boxBottom; r++) {
                setPixel(r, boxLeft, true);
                setPixel(r, boxRight, true);
            }
        }
        drawText(itemText, row, itemCol);
    }
    // Show "New Contact" option at bottom
    const newContactRow = startRow + visibleContacts * 7;
    const itemText = TEXT.NEW_CONTACT;
    const textWidth = itemText.length * 4;
    const itemCol = 12;
    if (contactSelected === contacts.length) {
        const boxLeft = itemCol - 3;
        const boxRight = itemCol + textWidth + 2;
        const boxTop = newContactRow - 1;
        const boxBottom = newContactRow + 6;
        for (let c = boxLeft; c <= boxRight; c++) {
            setPixel(boxTop, c, true);
            setPixel(boxBottom, c, true);
        }
        for (let r = boxTop; r <= boxBottom; r++) {
            setPixel(r, boxLeft, true);
            setPixel(r, boxRight, true);
        }
    }
    drawText(itemText, newContactRow, itemCol);
}

// Draw new contact screen
function drawNewContact() {
    clearScreen();
    
    drawText(TEXT.NEW_CONTACT, 12, 10);
    drawText('NAME:', 22, 5);
    
    // Draw current name input
    if (currentContact) {
        drawText(currentContact.toUpperCase(), 30, 5);
    }
    
    // Show cursor
    const cursorCol = 5 + currentContact.length * 4;
    drawText('_', 30, cursorCol);
}

// Draw compose message screen
function drawComposeMessage() {
    clearScreen();
    
    drawText(TEXT.TO, 12, 5);
    drawText(currentContact.toUpperCase(), 12, 15);
    
    drawText(TEXT.MESSAGE, 20, 5);
    
    // Draw message text (word wrap)
    if (messageText) {
        const maxCharsPerLine = 18;
        let row = 28;
        let currentLine = '';
        
        for (let i = 0; i < messageText.length; i++) {
            currentLine += messageText[i];
            
            if (currentLine.length >= maxCharsPerLine || i === messageText.length - 1) {
                drawText(currentLine.toUpperCase(), row, 5);
                row += 7;
                currentLine = '';
                
                if (row > 42) break; // Stop if we run out of space
            }
        }
        
        // Show cursor at end
        if (currentLine.length === 0 && row <= 42) {
            const lastLineLength = messageText.slice(-(maxCharsPerLine)).split('\n').pop().length;
            drawText('_', row - 7, 5 + (lastLineLength % maxCharsPerLine) * 4);
        }
    } else {
        drawText('_', 28, 5);
    }
}

// Draw call screen
function drawCallScreen() {
    clearScreen();
    drawText('CALLING', 12, 25);
    drawText(formatPhoneNumber(phoneNumber), 20, 10);
    drawText('TIMER:', 28, 10);
    // Format timer as mm:ss
    const min = String(Math.floor(callSeconds / 60)).padStart(2, '0');
    const sec = String(callSeconds % 60).padStart(2, '0');
    drawText(min + ':' + sec, 28, 40);
    drawText('ESC TO END', 38, 18);
}

// Start call timer
function startCallTimer() {
    callSeconds = 0;
    drawCallScreen();
    callTimer = setInterval(() => {
        callSeconds++;
        drawCallScreen();
    }, 1000);
}

// End call timer
function endCallTimer() {
    if (callTimer) {
        clearInterval(callTimer);
        callTimer = null;
    }
    callSeconds = 0;
}

// Setup controls
function setupControls() {
    // D-pad controls
    document.getElementById('up').addEventListener('click', handleUp);
    document.getElementById('down').addEventListener('click', handleDown);
    document.getElementById('left').addEventListener('click', handleLeft);
    document.getElementById('right').addEventListener('click', handleRight);
    document.getElementById('select').addEventListener('click', handleSelect);
    
    // Keyboard controls
    document.addEventListener('keydown', (e) => {
        // Handle number keys for T9 input
        if (e.key >= '0' && e.key <= '9') {
            if (currentScreen === 'messages' && (messageScreen === 'compose' || messageScreen === 'new_contact')) {
                e.preventDefault();
                handleT9Input(e.key);
                return;
            } else if (currentScreen === 'phone') {
                e.preventDefault();
                // Only allow up to 10 digits
                const digits = phoneNumber.replace(/\D/g, '');
                if (digits.length < 10 && e.key >= '0' && e.key <= '9') {
                    phoneNumber += e.key;
                    drawPhone();
                }
                return;
            }
        }
        
        switch(e.key) {
            case 'ArrowUp':
                e.preventDefault();
                handleUp();
                break;
            case 'ArrowDown':
                e.preventDefault();
                handleDown();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                handleLeft();
                break;
            case 'ArrowRight':
                e.preventDefault();
                handleRight();
                break;
            case 'Enter':
                e.preventDefault();
                handleSelect();
                break;
            // Handle Escape key for ending call
            case 'Escape':
                if (currentScreen === 'call') {
                    e.preventDefault();
                    endCallTimer();
                    currentScreen = 'phone';
                    drawPhone();
                    return;
                }
                e.preventDefault();
                handleEscape();
                break;
        }
        
        // Handle Backspace/Delete for deleting last character
        if (e.key === 'Backspace' || e.key === 'Delete') {
            if (currentScreen === 'phone' && phoneNumber) {
                e.preventDefault();
                phoneNumber = phoneNumber.slice(0, -1);
                drawPhone();
                return;
            } else if (currentScreen === 'messages') {
                if (messageScreen === 'compose' && messageText) {
                    e.preventDefault();
                    messageText = messageText.slice(0, -1);
                    currentKey = '';
                    keyPressCount = 0;
                    drawComposeMessage();
                    return;
                } else if (messageScreen === 'new_contact' && currentContact) {
                    e.preventDefault();
                    currentContact = currentContact.slice(0, -1);
                    currentKey = '';
                    keyPressCount = 0;
                    drawNewContact();
                    return;
                }
            }
        }
        // Handle Enter for call/send
        if (e.key === 'Enter') {
            if (currentScreen === 'phone' && phoneNumber) {
                e.preventDefault();
                currentScreen = 'call';
                startCallTimer();
                return;
            } else if (currentScreen === 'messages' && messageScreen === 'compose' && messageText) {
                e.preventDefault();
                clearScreen();
                drawText(TEXT.SENDING, 20, 25);
                setTimeout(() => {
                    clearScreen();
                    drawText(TEXT.SENT, 22, 30);
                    setTimeout(() => {
                        messageText = '';
                        messageScreen = 'contacts';
                        drawMessagesContacts();
                    }, 1000);
                }, 1000);
                return;
            }
        }
    });
    
    // Numpad
    document.querySelectorAll('.num-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const num = btn.getAttribute('data-num');
            if (currentScreen === 'phone') {
                // Only allow up to 10 digits
                const digits = phoneNumber.replace(/\D/g, '');
                if (digits.length < 10) {
                    phoneNumber += num;
                    drawPhone();
                }
            } else if (currentScreen === 'messages' && (messageScreen === 'compose' || messageScreen === 'new_contact')) {
                handleT9Input(num);
            }
        });
    });
    
    // Back button
    document.getElementById('back').addEventListener('click', handleBack);
    
    // Call button
    document.getElementById('call').addEventListener('click', () => {
        if (currentScreen === 'phone' && phoneNumber) {
            clearScreen();
            drawText(TEXT.CALLING, 20, 25);
            drawText(phoneNumber, 28, 15);
            
            setTimeout(() => {
                drawPhone();
            }, 2000);
        } else if (currentScreen === 'messages' && messageScreen === 'compose' && messageText) {
            // Send message
            clearScreen();
            drawText(TEXT.SENDING, 20, 25);
            
            setTimeout(() => {
                clearScreen();
                drawText(TEXT.SENT, 22, 30);
                setTimeout(() => {
                    messageText = '';
                    messageScreen = 'contacts';
                    drawMessagesContacts();
                }, 1000);
            }, 1000);
        }
    });
}

// Setup fullscreen functionality
function setupFullscreen() {
    const fullscreenBtn = document.getElementById('fullscreen-btn');
    
    fullscreenBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.error('Error attempting to enable fullscreen:', err);
            });
        } else {
            document.exitFullscreen();
        }
    });
    
    // Update button text based on fullscreen state
    document.addEventListener('fullscreenchange', () => {
        if (document.fullscreenElement) {
            fullscreenBtn.textContent = 'Exit Fullscreen (ESC)';
            fullscreenBtn.classList.add('active');
        } else {
            fullscreenBtn.textContent = 'Enter Fullscreen';
            fullscreenBtn.classList.remove('active');
        }
    });
}

// Handle T9 multi-tap input
function handleT9Input(key) {
    if (!T9_KEYS[key]) return;
    
    const chars = T9_KEYS[key];
    
    // Clear previous timeout
    if (keyTimeout) {
        clearTimeout(keyTimeout);
    }
    
    if (key === currentKey) {
        // Same key pressed again - cycle through characters
        keyPressCount = (keyPressCount + 1) % chars.length;
        
        // Remove last character and add new one
        if (messageScreen === 'compose') {
            messageText = messageText.slice(0, -1) + chars[keyPressCount];
        } else if (messageScreen === 'new_contact') {
            currentContact = currentContact.slice(0, -1) + chars[keyPressCount];
        }
    } else {
        // Different key - add first character of new key
        currentKey = key;
        keyPressCount = 0;
        
        if (messageScreen === 'compose') {
            messageText += chars[0];
        } else if (messageScreen === 'new_contact') {
            if (currentContact.length < 12) { // Limit contact name length
                currentContact += chars[0];
            }
        }
    }
    
    // Set timeout to move to next character
    keyTimeout = setTimeout(() => {
        currentKey = '';
        keyPressCount = 0;
    }, 1000);
    
    // Redraw screen
    if (messageScreen === 'compose') {
        drawComposeMessage();
    } else if (messageScreen === 'new_contact') {
        drawNewContact();
    }
}

// Handle controls
function handleUp() {
    if (currentScreen === 'idle') {
        // Do nothing on idle screen
        return;
    } else if (currentScreen === 'menu') {
        menuSelected = (menuSelected - 1 + menuItems.length) % menuItems.length;
        drawMenu();
    } else if (currentScreen === 'snake' && gameLoop) {
        if (direction !== 'down') {
            nextDirection = 'up';
        }
    } else if (currentScreen === 'ringtones') {
        ringtoneSelected = (ringtoneSelected - 1 + ringtones.length) % ringtones.length;
        drawRingtones();
    } else if (currentScreen === 'messages') {
        if (messageScreen === 'contacts') {
            contactSelected = (contactSelected - 1 + contacts.length + 1) % (contacts.length + 1);
            drawMessagesContacts();
        }
    }
}

function handleDown() {
    if (currentScreen === 'idle') {
        // Do nothing on idle screen
        return;
    } else if (currentScreen === 'menu') {
        menuSelected = (menuSelected + 1) % menuItems.length;
        drawMenu();
    } else if (currentScreen === 'snake' && gameLoop) {
        if (direction !== 'up') {
            nextDirection = 'down';
        }
    } else if (currentScreen === 'ringtones') {
        ringtoneSelected = (ringtoneSelected + 1) % ringtones.length;
        drawRingtones();
    } else if (currentScreen === 'messages') {
        if (messageScreen === 'contacts') {
            contactSelected = (contactSelected + 1) % (contacts.length + 1);
            drawMessagesContacts();
        }
    }
}

function handleLeft() {
    if (currentScreen === 'snake' && gameLoop) {
        if (direction !== 'right') {
            nextDirection = 'left';
        }
    }
}

function handleRight() {
    if (currentScreen === 'snake' && gameLoop) {
        if (direction !== 'left') {
            nextDirection = 'right';
        }
    }
}

function handleSelect() {
    if (currentScreen === 'idle') {
        // Press Enter/Select to go to menu
        currentScreen = 'menu';
        menuSelected = 0;
        drawMenu();
    } else if (currentScreen === 'menu') {
        switch (menuSelected) {
            case 0: // Snake Game
                currentScreen = 'snake';
                initSnakeGame();
                break;
            case 1: // Ringtones
                currentScreen = 'ringtones';
                ringtoneSelected = 0;
                drawRingtones();
                break;
            case 2: // Messages
                currentScreen = 'messages';
                messageScreen = 'contacts';
                contactSelected = 0;
                messageText = '';
                currentContact = '';
                drawMessagesContacts();
                break;
            case 3: // Phone
                currentScreen = 'phone';
                phoneNumber = '';
                drawPhone();
                break;
        }
    } else if (currentScreen === 'snake') {
        // In snake game, select pauses the game
        if (gameLoop) {
            clearInterval(gameLoop);
            gameLoop = null;
        } else {
            updateSnake();
            gameLoop = setInterval(updateSnake, 150);
        }
    } else if (currentScreen === 'ringtones') {
        // In ringtones, select plays the ringtone
        if (ringtonePlayback) {
            ringtonePlayback.pause();
            ringtonePlayback = null;
        } else {
            // Play selected ringtone mp3 (full duration)
            ringtonePlayback = new Audio(ringtones[ringtoneSelected].file);
            ringtonePlayback.play();
            // Let it play for full duration
            ringtonePlayback.addEventListener('ended', () => {
                ringtonePlayback = null;
            });
        }
    } else if (currentScreen === 'messages') {
        if (messageScreen === 'contacts') {
            // In contacts list, select opens the chat with the contact
            currentContact = contacts[contactSelected];
            messageScreen = 'compose';
            drawComposeMessage();
        } else if (messageScreen === 'compose') {
            // In compose message screen, select sends the message
            clearScreen();
            drawText(TEXT.SENDING, 20, 25);
            
            setTimeout(() => {
                clearScreen();
                drawText(TEXT.SENT, 22, 30);
                setTimeout(() => {
                    messageText = '';
                    messageScreen = 'contacts';
                    drawMessagesContacts();
                }, 1000);
            }, 1000);
        } else if (messageScreen === 'new_contact') {
            // In new contact screen, select saves the contact
            if (currentContact) {
                contacts.push(currentContact);
                currentContact = '';
            }
            messageScreen = 'contacts';
            drawMessagesContacts();
        }
    } else if (currentScreen === 'phone') {
        // In phone screen, select starts a call
        currentScreen = 'call';
        startCallTimer();
    }
}

function handleEscape() {
    if (currentScreen === 'menu') {
        // In menu, ESC does nothing
        return;
    } else if (currentScreen === 'snake') {
        // In snake game, ESC returns to menu
        clearInterval(gameLoop);
        gameLoop = null;
        currentScreen = 'menu';
        drawMenu();
    } else if (currentScreen === 'ringtones') {
        // In ringtones, ESC returns to menu
        currentScreen = 'menu';
        drawMenu();
    } else if (currentScreen === 'messages') {
        if (messageScreen === 'compose') {
            // In compose message screen, ESC cancels and returns to contacts
            messageText = '';
            messageScreen = 'contacts';
            drawMessagesContacts();
        } else if (messageScreen === 'new_contact') {
            // In new contact screen, ESC cancels and returns to contacts
            currentContact = '';
            messageScreen = 'contacts';
            drawMessagesContacts();
        } else {
            // In contacts list, ESC returns to menu
            currentScreen = 'menu';
            drawMenu();
        }
    } else if (currentScreen === 'phone') {
        // In phone screen, ESC ends the call
        endCallTimer();
        currentScreen = 'menu';
        drawMenu();
    }
}

function handleBack() {
    if (currentScreen === 'idle') {
        // Already on idle screen, do nothing
        return;
    } else if (currentScreen === 'menu') {
        // Go back to idle screen from menu
        currentScreen = 'idle';
        drawIdleScreen();
    } else if (currentScreen === 'phone' && phoneNumber) {
        // Delete last digit
        phoneNumber = phoneNumber.slice(0, -1);
        drawPhone();
    } else if (currentScreen === 'call') {
        // End call and return to phone screen
        endCallTimer();
        currentScreen = 'phone';
        drawPhone();
    } else if (currentScreen === 'messages') {
        if (messageScreen === 'compose' && messageText) {
            // Delete last character from message
            messageText = messageText.slice(0, -1);
            currentKey = '';
            keyPressCount = 0;
            drawComposeMessage();
        } else if (messageScreen === 'compose') {
            // Go back to contacts list
            messageText = '';
            messageScreen = 'contacts';
            drawMessagesContacts();
        } else if (messageScreen === 'new_contact' && currentContact) {
            // Delete last character from contact name
            currentContact = currentContact.slice(0, -1);
            currentKey = '';
            keyPressCount = 0;
            drawNewContact();
        } else if (messageScreen === 'new_contact') {
            // Go back to contacts list
            messageScreen = 'contacts';
            drawMessagesContacts();
        } else {
            // Go back to menu from contacts list
            currentScreen = 'menu';
            drawMenu();
        }
    } else if (currentScreen !== 'idle') {
        // Go back to menu from other screens
        if (gameLoop) {
            clearInterval(gameLoop);
            gameLoop = null;
        }
        currentScreen = 'menu';
        drawMenu();
    }
}
