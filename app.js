// Week 2 · Lab 3 — The DOM
// Write the five TODO lines. Do not edit index.html at any point today.
// Cycle for every step: predict -> type -> save -> reload -> observe -> explain.

// ---------------------------------------------------------------- Step 1
// Prove this file is connected before you write anything else.
console.log("app.js is running");


// ---------------------------------------------------------------- Step 2
// Select the heading, then LOOK at what you got before using it.
const heading = document.querySelector("h1");
console.log("heading is:", heading);
console.log("its text is:", heading.textContent);


// ---------------------------------------------------------------- Step 3
heading.textContent = heading.textContent + " · Web & Mobile 2026";


// ---------------------------------------------------------------- Step 4
const photo = document.querySelector("#photo");
photo.alt = "a photo of me at UPH"
console.log("photo.src is:", photo.src);
photo.src = "nope.jpg";


// ---------------------------------------------------------------- Step 5
// TODO 3: give the #about section the class "highlight" so the cream background
//         and gold left border from styles.css appear. One line.
//         Hint: select #about, then .classList.add("highlight")
document.querySelector("#about")
  .classList.add("highlight");


// ---------------------------------------------------------------- Step 6
const skills = ["HTML", "CSS", "JavaScript", "Git", "DevTools"];
const list = document.querySelector("#skills");

list.innerHTML = "";              // 1. clear
for (const skill of skills) {     // 2. loop
  const li = document.createElement("li");  
  li.textContent = skill; 
  list.append(li);
}


// ---------------------------------------------------------------- Step 7
// TODO 5: remove the FIRST list item from #skills, so the page shows four
//         skills instead of five. Two steps on one line:
//         select "#skills li" (querySelector gives you the first match),
//         then call .remove() on it.
document.querySelector("#skills li").remove();


// ---------------------------------------------------------------- Step 8
// Nothing to write. Open DevTools -> Elements, expand <ul id="skills">, and
// compare what you see there with what index.html actually contains.
// Then right-click your <h1> -> Inspect, and type $0.textContent in the console.
