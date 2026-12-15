
 let inputDir = { x: 0, y: 0 };
const foodSound = new Audio('food.mp3');
const gameOverSound = new Audio('gameover.mp3');
const moveSound = new Audio('move.mp3');
let musicSound = new Audio('music.mp3');
let speed = 2;
let score = 0;  // Initialize score to 0
let lastPaintTime = 0;
let snakeArr = [
    { x: 13, y: 13 }
];
let food = { x: 6, y: 9 };

// Select elements for the game over modal and score box
const gameOverModal = document.getElementById('gameOverModal');
const finalScoreDisplay = document.getElementById('finalScore');
const playAgainBtn = document.getElementById('playAgainBtn');

// Function to update the score on the screen
function updateScore() {
    document.getElementById('scorebox').textContent = "Score: " + score;
}

// Main game function
function main(ctime) {
    window.requestAnimationFrame(main);

    // Control game speed
    if ((ctime - lastPaintTime) / 1000 < 1 / speed) {
        return;
    }
    lastPaintTime = ctime;
    gameEngine();
}

function isCollide(snake) {
    for (let i = 1; i < snakeArr.length; i++) {
        if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) {
            return true;
        }
    }
    if (snake[0].x >= 18 || snake[0].x <= 0 || snake[0].y >= 18 || snake[0].y <= 0) {
        return true;
    }
}

function gameEngine() {
    musicSound.play();

    // Game Over Logic
    if (isCollide(snakeArr)) {
        gameOverSound.play();
        musicSound.pause();
        inputDir = { x: 0, y: 0 };

        // Display the game over modal and the score
        finalScoreDisplay.textContent = "Score: " + score; 
        gameOverModal.style.display = 'flex';  // Show the modal
        updateScore(); // Update score display after game over
    }

    // If snake eats the food
    if (snakeArr[0].y === food.y && snakeArr[0].x === food.x) {
        snakeArr.unshift({ x: snakeArr[0].x + inputDir.x, y: snakeArr[0].y + inputDir.y });
        foodSound.play();

        // Generate new food coordinates
        let a = 2;
        let b = 16;
        food = { x: Math.round(a + (b - a) * Math.random()), y: Math.round(a + (b - a) * Math.random()) };

        score += 10; 
        updateScore(); // Update score display after eating food
    }

    // Moving the snake
    for (let a = snakeArr.length - 2; a >= 0; a--) {
        snakeArr[a + 1] = { ...snakeArr[a] };
    }
    snakeArr[0].x = snakeArr[0].x + inputDir.x;
    snakeArr[0].y = snakeArr[0].y + inputDir.y;

    // Display snake and food
    board.innerHTML = "";
    snakeArr.forEach((e, index) => {
        let snakeElement = document.createElement('div');
        snakeElement.style.gridRowStart = e.y;
        snakeElement.style.gridColumnStart = e.x;
        if (index == 0) {
            snakeElement.classList.add('head');
        } else {
            snakeElement.classList.add('snake');
        }
        board.appendChild(snakeElement);
    });

    // Display food
    let foodElement = document.createElement('div');
    foodElement.style.gridRowStart = food.y;
    foodElement.style.gridColumnStart = food.x;
    foodElement.classList.add('food');
    board.appendChild(foodElement);
}

// Keyboard control logic
window.addEventListener('keydown', e => {
    inputDir = { x: 0, y: 1 }; // Start the game
    moveSound.play();
    switch (e.key) {
        case "ArrowUp":
            inputDir.x = 0;
            inputDir.y = -1;
            break;
        case "ArrowDown":
            inputDir.x = 0;
            inputDir.y = 1;
            break;
        case "ArrowRight":
            inputDir.x = 1;
            inputDir.y = 0;
            break;
        case "ArrowLeft":
            inputDir.x = -1;
            inputDir.y = 0;
            break;
        default:
            break;
    }
});

// Play Again Button Click
playAgainBtn.addEventListener('click', () => {
    gameOverModal.style.display = 'none';  
    score = 0;
    snakeArr = [{ x: 13, y: 13 }];  
    inputDir = { x: 0, y: 0 }; 
    updateScore();  
    window.requestAnimationFrame(main);  
});

// Start the game loop
window.requestAnimationFrame(main);
#hi

  I have a Google Sheets workbook named "Visible Promotions BAU (11/Nov/2026)". It contains multiple tabs related to promotions, Salesforce data, promotion content, migration, and mapping.

I have shared screenshots showing the workbook structure. One important column visible in the workbook is "JSON_Content__c", but I do NOT want to restrict the search to this column.

My requirement

I want a Python automation script that searches for the HTML "<p>" tag across ALL Excel files and ALL sheets/tabs.

1. Files and sheets to scan

Scan every Excel file provided in the input folder and every sheet inside each Excel file.

Some visible sheet names are:

- Active in Matrixx
- Data Migration Fallback Service Promotions
- In Market Promos as of 28/11/2026
- Promotions - Salesforce_Normalized for NSA
- Promotions - Salesforce Dump
- Redemption Codes
- Promotion Items
- Promotion Model Content
- Promotion Model Content_JSON
- Promotion Compatibility
- Mapping for UI Contents (BAU to NSA)
- Promotion Priority (Matrixx)
- Queries
- QA/Migration Status
- DPM Localization

These are examples from the screenshots. Automatically detect and scan all available sheet names instead of hardcoding them.

2. Search requirement

Search every populated cell in every sheet for HTML paragraph opening tags:

- "<p>"
- "<p class="...">"
- "<p style="...">"
- "<P>"
- Other valid "<p>" opening-tag variations.

Use a proper regular expression to identify opening paragraph tags without incorrectly matching unrelated HTML tags.

Do not search only the JSON_Content__c column. Search all columns.

3. Extract complete related promotion details

Whenever "<p>" is found, extract:

1. Excel file name.
2. Sheet name.
3. Excel row number.
4. Column header.
5. Column letter.
6. Complete matching cell content.
7. Complete original row data.
8. Promotion ID, if available.
9. Promotion name, if available.
10. Number of "<p>" opening tags in that cell.

If multiple cells in one row contain "<p>", capture every matching cell.

Do not lose any promotion details.

4. Consolidated output

Generate one Excel report named "P_Tag_Analysis_Report.xlsx".

Create these output sheets:

P_Tag_Matches

- File Name
- Sheet Name
- Row Number
- Promotion ID
- Promotion Name
- Column Name
- Column Letter
- Matching Cell Content
- P Tag Count
- Complete Original Row Data

Summary

- File Name
- Sheet Name
- Total Matching Rows
- Total Matching Cells
- Total P Tag Occurrences

All_Sheet_Summary

- File Name
- Sheet Name
- Total Rows Scanned
- Total Cells Scanned
- Matching Rows
- Matching Cells
- P Tag Occurrences

5. Important conditions

- Scan all sheets automatically.
- Scan all columns, including JSON_Content__c.
- Do not skip hidden sheets.
- Do not skip sheets with no matches.
- Do not stop after finding the first match.
- Avoid duplicate matching-cell records.
- Preserve the original Excel files without modifying them.
- Handle JSON, HTML, multiline strings, null values, and empty cells.
- Handle large Excel files.
- Support multiple ".xlsx" and ".xlsm" files in an input folder.
- Print progress while scanning each file and sheet.

6. Final execution

Use Python with openpyxl and regular expressions.

Provide:

1. Complete runnable Python code.
2. Required pip installation commands.
3. Input folder configuration.
4. Instructions to execute in VS Code.
5. Output Excel generation.
6. Final terminal summary with total files, sheets, matching rows, matching cells, and total "<p>" occurrences.

Before writing the code, understand the entire requirement and provide a reliable implementation.

IMPORTANT: I need the complete promotion row details wherever "<p>" occurs, across every file and every tab. Do not limit the script to a particular sheet or column. Do not modify the source files.