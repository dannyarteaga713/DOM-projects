document.addEventListener("DOMContentLoaded", function ()
{
    const noteContainer = document.getElementById("note-container");
    const newNoteButton = document.getElementById("new-note-button");
    const colorForm = document.getElementById("color-form");
    const colorInput = document.getElementById("color-input");

    // TODO: Load the note color from the local storage. Default to "black" if none exists.
    let noteColor = localStorage.getItem("noteColor") || "black"; 
    
    // TODO: Load the note ID counter from the local storage. Default to 1 if none exists.
    let noteIdCounter = parseInt(localStorage.getItem("noteIdCounter")) || 1; 

    // TODO: Load the notes from the local storage. Default to an empty array if none exists.
    let savedNotes = JSON.parse(localStorage.getItem("notesData")) || [];

    // Instantly render any notes retrieved from local storage when the page loads
    savedNotes.forEach(function(savedNote) {
        const note = document.createElement("textarea");
        note.setAttribute("data-note-id", savedNote.id.toString());
        note.value = savedNote.content; 
        note.className = "note"; 
        note.style.backgroundColor = noteColor; 
        noteContainer.appendChild(note);
    });

    function addNewNote ()
    {
        const id = noteIdCounter;
        const content = `Note ${id}`;

        const note = document.createElement("textarea");
        note.setAttribute("data-note-id", id.toString()); // Stores the note ID to its data attribute.
        note.value = content; // Sets the note ID as value.
        note.className = "note"; // Sets a CSS class.
        note.style.backgroundColor = noteColor; // Sets the note's background color using the last selected note color.
        noteContainer.appendChild(note); // Appends it to the note container element as its child.

        noteIdCounter++; // Increments the counter since the ID is used for this note.

        // Sync the updated unique tracking ID counter to local storage
        localStorage.setItem("noteIdCounter", noteIdCounter.toString());

        // TODO: Add new note to the saved notes in the local storage.
        savedNotes.push({ id: id, content: content });
        localStorage.setItem("notesData", JSON.stringify(savedNotes));
    }

    colorForm.addEventListener("submit", function (event)
    {
        event.preventDefault(); // Prevents the default event.

        const newColor = colorInput.value.trim();  // Removes whitespaces.

        if (newColor !== "") {
            const notes = document.querySelectorAll(".note");
            for (const note of notes)
            {
                note.style.backgroundColor = newColor;
            }

            colorInput.value = ""; // Clears the color input field after form submission.

            noteColor = newColor; // Updates the stored note color with the new selection.

            // TODO: Update the note color in the local storage.
            localStorage.setItem("noteColor", noteColor);
        }
    });

    newNoteButton.addEventListener("click", function ()
    {
        addNewNote();
    });

    document.addEventListener("dblclick", function (event)
    {
        if (event.target.classList.contains("note"))
        {
            // Extract the unique ID from the clicked element's data attribute
            const targetId = parseInt(event.target.getAttribute("data-note-id"));
            
            event.target.remove(); // Removes the clicked note from the user's screen.

            // TODO: Delete the note from the saved notes in the local storage.
            savedNotes = savedNotes.filter(note => note.id !== targetId);
            localStorage.setItem("notesData", JSON.stringify(savedNotes));
        }
    });

    noteContainer.addEventListener("blur", function (event)
    {
        if (event.target.classList.contains("note"))
        {
            const targetId = parseInt(event.target.getAttribute("data-note-id"));
            const updatedContent = event.target.value;

            // TODO: Update the note from the saved notes in the local storage.
            savedNotes = savedNotes.map(function(note) {
                if (note.id === targetId) {
                    return { id: note.id, content: updatedContent };
                }
                return note;
            });
            localStorage.setItem("notesData", JSON.stringify(savedNotes));
        }
    }, true); // Listens during the capturing phase as requested to intercept the un-bubbled blur event

    window.addEventListener("keydown", function (event)
    {
        /* Ignores key presses made for color and note content inputs. */
        if (event.target.id === "color-input" || event.target.type === "textarea")
        {
            return;
        }

        /* Adds a new note when the "n" key is pressed. */
        if (event.key === "n" || event.key === "N")
        {
            addNewNote(); // Adds a new note.
        }
    });
});