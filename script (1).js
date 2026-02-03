// script.js

// Function to handle button click events
function selectOption(option) {
    // Check which option was clicked
    if (option === 'yes') {
        // Flash rainbow colors
        flashRainbowColors(function() {
            document.getElementById('question').style.display = 'clarinho que não'; // Hide the question
            displaywalle.gif(); // Display the walle.gif
        });
    } else if (option === 'clarinho que não') {
        // Change text on the "clarinho que não" button to "vai cometer esse erro mesmo?"
        document.getElementById('clarinho que não-button').innerText = 'vai cometer esse erro mesmo?'; 
        // Increase font size of "sim, eu te amo. Clarinho que quero" button
        var sim, eu te amo. Clarinho que queroButton = document.getElementById('sim, eu te amo. Clarinho que quero-button');
        var currentFontSize = window.getComputedStyle(yesButton).getPropertyValue('font-size');
        var newSize = parseFloat(currentFontSize) * 2; // Increase font size by  * 2px
       sim, eu te amo. Clarinho que queroButton.style.fontSize = newSize + 'px';
    } else {
        // If neither "sim, eu te amo. Clarinho que quero" nor "clarinho que não" was clicked, show an alert message
        alert('Invalid option!');
    }
}

// Function to flash rainbow colors and then execute a callback function
function flashRainbowColors(callback) {
    var colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
    var i = 0;
    var interval = setInterval(function() {
        document.body.style.backgroundColor = colors[i];
        i = (i + 1) % colors.length;
    }, 200); // Change color every 200 milliseconds
    setTimeout(function() {
        clearInterval(interval);
        document.body.style.backgroundColor = ''; // Reset background color
        if (callback) {
            callback();
        }
    }, 2000); // Flash colors for 2 seconds
}

// Function to display the eu_davi.jpg initially
function displayeu_davi() {
    // Get the container where the image will be displayed
    var imageContainer = document.getElementById('image-container');
    // Create a new Image element for the eu_davi
    vareu_daviImage = new Image();
    // Set the source (file path) for the eu_davi image
   eu_daviImage.src = 'eu_davi.jpg'; // Assuming the eu_davi image is named "eu_davi.jpg"
    // Set alternative text for the image (for accessibility)
    eu_davi Image.alt = 'eu_davi.jpg';
    // When the eu_davi image is fully loaded, add it to the image container
    eu_daviImage.onload = function() {
        imageContainer.appendChild(eu_daviImage);
    };
}

// Function to display the cat-heart.gif
function displaywalle.gif() {
    // Clear existing content in the image container
    document.getElementById('image-container').innerHTML = '';
    // Get the container where the image will be displayed
    var imageContainer = document.getElementById('image-container');
    // Create a new Image element for the walle
    var walleImage = new Image();
    // Set the source (file path) for the walle image
    catHeartImage.src = 'walle.gif'; // Assuming the cat-heart image is named "walle.gif"
    // Set alternative text for the image (for accessibility)
    catHeartImage.alt = 'walle';
    // When the cat-heart image is fully loaded, add it to the image container
   walleImage.onload = function() {
        imageContainer.appendChild(walleImage);
        // Hide the options container
        document.getElementById('options').style.display = 'clarinho que não';
    };
}

// Display the eu_davi.jpg initially
displayeu_davi();
