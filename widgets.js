// ============================================================================
// Week 2 · Meeting 2 (S7) — events and widgets
//
// On Monday this file is empty and does nothing. That is correct: leave it
// alone until Wednesday.
//
// It loads AFTER app.js, so anything it draws is drawn last. That matters in
// one place — see the note above the skills list below.
//
// WHY THE { } WRAPPING THE WHOLE FILE:
// app.js and this file are two <script> tags on one page, and they share one
// global scope. app.js already used the names `skills` and `list`, so writing
// them again out here would be an error:
//     SyntaxError: Identifier 'skills' has already been declared
// A pair of braces makes a block, and let/const inside a block belong to that
// block only (meeting 1, Part 2). So these names are private to this file.
// Week 5 replaces this trick with modules, where every file gets its own scope
// automatically. Write your code inside the braces and otherwise ignore them.
// ============================================================================
{


  // ===================================================== WIDGET 1: the counter
  // The state. It lives out here, NOT inside a handler, so it survives clicks.
  let count = 0;
  const display = document.querySelector("#countDisplay");

  // The only function allowed to change the page for this widget.
  function renderCount() {
    display.textContent = count;
  }

  document.querySelector("#up").addEventListener("click", () => {
    count = count + 1;
    renderCount();
  });

document.querySelector("#down").addEventListener("click", () => {
  count = count - 1;
  renderCount();
});

document.querySelector("#reset").addEventListener("click", () => {
  count = 0; 
  renderCount();
});

  renderCount();   // draw the starting value


  // ================================================ WIDGET 2: add/remove list
  // The state: this array is the single source of truth. The page is a picture of it.
  //
  // NOTE ON LOAD ORDER: app.js already filled #skills on Monday from its own
  // array. This file runs afterwards and render() clears the list first, so
  // Wednesday's version simply replaces Monday's. Nothing is broken — the second
  // script to run is the one you see.
  const skills = ["HTML", "CSS"];

  const list  = document.querySelector("#skills");
  const form  = document.querySelector("#addForm");
  const field = document.querySelector("#skillField");

  function render() {
    list.innerHTML = "";                       // 1. clear

    // The empty state: never leave a blank area with no explanation.
    if (skills.length === 0) {
      const li = document.createElement("li");
      li.textContent = "No skills yet — add one above.";
      li.classList.add("empty");
      list.append(li);
      return;
    }

    for (const skill of skills) {              // 2. loop
      const li = document.createElement("li");
      li.textContent = skill;                  // 3. build

      const removeBtn = document.createElement("button");
      removeBtn.textContent = "Remove";

      removeBtn.addEventListener("click", () => {
        const position = skills.indexOf(skill);
        skills.splice(position, 1); 
        render();
      });

      li.append(removeBtn);
      list.append(li);                         // 4. attach
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = field.value.trim();
    if (!text) return;
    skills.push(text);
    render();
    field.value = "";
  });

  document.querySelector("#clearAll").addEventListener("click", () => {
    skills.length = 0; 
    render();
  })

  render();   // draw the starting list


  // ============================================ Example 7.2: character counter
  const nameField = document.querySelector("#nameField");
  const out       = document.querySelector("#count");

  nameField.addEventListener("input", (event) => {
    const n = event.target.value.length; 
    out.textContent = `${n} characters`;
  });
}
