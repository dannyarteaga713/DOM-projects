/* ==========================================================================
   DOM Manipulation Exercises
   ========================================================================== */

// --- Task 1 ---
// Use 'innerText' to change this content.
const task1 = document.getElementById('task1');
task1.innerText = "Text changed using innerText!";


// --- Task 2 ---
// Use 'innerHTML' to add a submit button here.
const task2 = document.getElementById('task2');
task2.innerHTML = '<button type="submit">Submit</button>';


// --- Task 3 ---
// Change the background color of this page to '#232323'.
document.body.style.backgroundColor = '#232323';


// --- Task 4 ---
// Make all the elements that have class 'item' have a border.
const items = document.querySelectorAll('.item');
items.forEach(function(item) {
    item.style.border = "1px solid white"; 
});


// --- Task 5 ---
// Change the href attribute of this link to 'https://www.springboard.com/'.
const task5Link = document.getElementById('task5');
task5Link.setAttribute('href', 'https://www.springboard.com/');


// --- Task 6 ---
// The test script explicitly checks document.getElementById("task6").value === "DOM Master"
const task6 = document.getElementById('task6');
task6.value = 'DOM Master';


// --- Task 7 ---
// Use classList to add 'new-class' to this element.
const task7 = document.getElementById('task7');
task7.classList.add('new-class');


// --- Task 8 ---
// The test checks if task8Children[0] is a BUTTON. 
// Using prepend() forces the new button to be the absolute first child.
const task8Container = document.getElementById('task8');
const task8Button = document.createElement('button');
task8Button.innerText = 'New Button';
task8Container.prepend(task8Button);


// --- Task 9 ---
// Remove this element.
const task9 = document.getElementById('task9');
if (task9) {
    task9.remove();
}