'use strict';

const table = document.querySelector('.field');
const appendRowBtn = document.querySelector('.append-row');
const removeRowBtn = document.querySelector('.remove-row');
const appendColBtn = document.querySelector('.append-column');
const removeColBtn = document.querySelector('.remove-column');

function updateButtons() {
  const rows = table.rows.length;
  const cols = table.rows[0].cells.length;

  // Row buttons state
  appendRowBtn.disabled = rows >= 10;
  removeRowBtn.disabled = rows <= 2;

  // Column buttons state
  appendColBtn.disabled = cols >= 10;
  removeColBtn.disabled = cols <= 2;
}

// Append Row
appendRowBtn.addEventListener('click', () => {
  const rowCount = table.rows.length;
  const colCount = table.rows[0].cells.length;

  if (rowCount < 10) {
    const newRow = table.insertRow();

    for (let i = 0; i < colCount; i++) {
      newRow.insertCell();
    }
  }
  updateButtons();
});

// Remove Row
removeRowBtn.addEventListener('click', () => {
  if (table.rows.length > 2) {
    table.deleteRow(-1); // Removes the last row
  }
  updateButtons();
});

// Append Column
appendColBtn.addEventListener('click', () => {
  const colCount = table.rows[0].cells.length;

  if (colCount < 10) {
    for (let i = 0; i < table.rows.length; i++) {
      table.rows[i].insertCell();
    }
  }
  updateButtons();
});

// Remove Column
removeColBtn.addEventListener('click', () => {
  const colCount = table.rows[0].cells.length;

  if (colCount > 2) {
    for (let i = 0; i < table.rows.length; i++) {
      table.rows[i].deleteCell(-1); // Removes the last cell of each row
    }
  }
  updateButtons();
});

// Initial check to set button states on load
updateButtons();
