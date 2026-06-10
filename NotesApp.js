const note = document.getElementById("note");
const btnAdd = document.getElementById("add");
const list = document.querySelector(".notes-list");
const searchInput = document.getElementById("search");
const counter = document.getElementById("counter");
let notes = [];

function count(notesArray) {
  if (notesArray.length !== 0) {
    counter.textContent = "Notes: " + notesArray.length;
  } else {
    counter.textContent = "No notes yet";
  }
}

searchInput.addEventListener("input", () => {
  const searchText = searchInput.value.toLowerCase();

  const filteredNotes = notes.filter((note) =>
    note.text.toLowerCase().includes(searchText),
  );

  renderNotes(filteredNotes);
  count(filteredNotes);
});

btnAdd.addEventListener("click", (e) => {
  e.preventDefault();
  if (note.value.trim() === "") {
    return;
  }

  const noteText = note.value;
  const newNote = {
    id: Date.now(),
    text: noteText,
    pinned: false,
  };
  notes.push(newNote);
  localStorage.setItem("notes", JSON.stringify(notes));
  renderNotes(notes);
  note.value = "";
  count(notes);
});

note.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    btnAdd.click();
  }
});

function createNote(newNote) {
  const li = document.createElement("li");
  const span = document.createElement("span");

  span.textContent = newNote.pinned ? "📌 " + newNote.text : newNote.text;
  if (newNote.pinned) {
    li.classList.add("pinned");
  };
  li.classList.add("note-item");

  const btnPin = document.createElement("button");
  btnPin.textContent = "📌";

  const btnDelete = document.createElement("button");
  btnDelete.textContent = "Delete";

  li.appendChild(span);
  li.appendChild(btnPin);
  li.appendChild(btnDelete);

  btnDelete.addEventListener("click", () => {
    notes = notes.filter((item) => item.id !== newNote.id);
    localStorage.setItem("notes", JSON.stringify(notes));
    renderNotes(notes);
    count(notes);
  });

  btnPin.addEventListener("click", () => {
    newNote.pinned = !newNote.pinned;
    notes.sort((a, b) => b.pinned - a.pinned);
    localStorage.setItem("notes", JSON.stringify(notes));
    renderNotes(notes);
  });

  span.addEventListener("dblclick", (e) => {
    e.stopPropagation();
    let input = document.createElement("input");
    input.type = "text";
    span.replaceWith(input);
    input.value = newNote.text;
    input.select();
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        saveEdit();
      }
    });

    function saveEdit() {
      if (input.value.trim() === "") {
        return;
      } else {
        newNote.text = input.value;
        localStorage.setItem("notes", JSON.stringify(notes));
        input.replaceWith(span);
        span.textContent = input.value;
        renderNotes(notes);
      }
    }
    input.addEventListener("blur", saveEdit);
  });
  return li;
}

const savedNotes = localStorage.getItem("notes");
if (savedNotes) {
  notes = JSON.parse(savedNotes);
  renderNotes(notes);
  count(notes);
}

function renderNotes(notesArray) {
  list.innerHTML = "";
  notesArray.forEach((note) => {
    const li = createNote(note);
    list.appendChild(li);
  });
}
