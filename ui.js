// ui.js

import { createRecord } from "./logic.js";
import { add_record, get_record } from "./state.js";

// ---- DOM ELEMENTS ----
const titleInput = document.getElementById("exp_t");
const amountInput = document.getElementById("amu_t");
const categorySelect = document.getElementById("type_c");
const form = document.querySelector("form");
const result = document.getElementById("result");

// ---- EVENT HANDLER ----
form.addEventListener("submit", (e) => {
  e.preventDefault();

  // 1. Read values from UI
  const title = titleInput.value;
  const amount = Number(amountInput.value);
  const category = categorySelect.value;

  // 2. Create record using logic.js
  const record = createRecord(title, amount, category);

  // 3. Store record using state.js
  add_record(record);

  // 4. Render updated data
  render();

  // 5. Clear inputs (optional UX)
  titleInput.value = "";
  amountInput.value = "";
  categorySelect.selectedIndex = 0;
});

// ---- RENDER FUNCTION ----
function render() {
  const records = get_record();

  // clear previous output
  result.innerText = "";

  // simple render (text-based for now)
  records.forEach((item, index) => {
    const line = document.createElement("div");
    line.innerText = `${index + 1}. ${item.title} - ₹${item.amount} (${item.category})`;
    result.appendChild(line);
  });
}

export { render };
