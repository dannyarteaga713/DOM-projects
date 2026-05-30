// Step 1: Wrap everything in a DOMContentLoaded listener since the script is in the <head>
document.addEventListener("DOMContentLoaded", function () {

    // Step 2: Get elements from the DOM using your exact HTML IDs
    const boxContainer = document.getElementById("box-container");
    const newBoxButton = document.getElementById("new-box-button");
    const colorForm = document.getElementById("color-form");
    const colorInput = document.getElementById("color-input");

    // Step 3: Initialize tracking variables
    // Defaulting to "black" to blend with body background, or your custom colors
    let currentBoxColor = "black"; 
    let boxCounter = 1;

    // Step 4: Handle Color Form Submission
    if (colorForm) {
        colorForm.addEventListener("submit", function (event) {
            // Prevent the form submission from triggering a page reload
            event.preventDefault();

            const submittedColor = colorInput.value.trim();
            if (submittedColor !== "") {
                // Update the state variable for future boxes
                currentBoxColor = submittedColor;

                // Grab all elements currently using the class "box" and update them instantly
                const allBoxes = document.querySelectorAll(".box");
                allBoxes.forEach(function (box) {
                    box.style.backgroundColor = currentBoxColor;
                });

                // Clear the input text field for a clean terminal feel
                colorInput.value = "";
            }
        });
    }

    // Step 5: Master function to build a new unique box
    function createNewBox() {
        const box = document.createElement("div");
        
        // Apply the mandated class name (inheriting your CSS flex centering rules)
        box.classList.add("box");
        box.style.backgroundColor = currentBoxColor;
        
        // Display the unique numerical ID inside the element
        box.textContent = boxCounter;
        
        // Save a permanent copy of the ID to a data attribute for hover retrieval later
        box.setAttribute("data-id", boxCounter);
        
        // Render it into the flexbox container and increment the counter sequence
        boxContainer.appendChild(box);
        boxCounter++;
    }

    // Step 6: Trigger new box creation on button click
    if (newBoxButton) {
        newBoxButton.addEventListener("click", createNewBox);
    }

    // Step 7: Double-click Event Delegation -> Remove item
    document.addEventListener("dblclick", function (event) {
        if (event.target.classList.contains("box")) {
            event.target.remove();
        }
    });

    // Step 8: Mouseover Event Delegation -> Display Page Coordinates
    document.addEventListener("mouseover", function (event) {
        if (event.target.classList.contains("box")) {
            event.target.textContent = `X: ${event.pageX}, Y: ${event.pageY}`;
        }
    });

    // Step 9: Mouseout Event Delegation -> Re-display original unique ID
    document.addEventListener("mouseout", function (event) {
        if (event.target.classList.contains("box")) {
            const originalId = event.target.getAttribute("data-id");
            event.target.textContent = originalId;
        }
    });

    // Step 10: Keydown Event Listener -> Handle 'N' or 'n' key presses
    document.addEventListener("keydown", function (event) {
        // Safe Guard: If the user is typing inside the input text box, do not spawn boxes!
        if (document.activeElement === colorInput) {
            return;
        }

        if (event.key === "n" || event.key === "N") {
            createNewBox();
        }
    });

});