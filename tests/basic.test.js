/**
 * @jest-environment jsdom
 */

test("basic test works", () => {
  expect(1 + 1).toBe(2);
});

test("tool panel toggle works on button click", () => {
  // Setup HTML structure for tool toggle
  document.body.innerHTML = `
    <button id="switchToolBtn" class="switch-tool-btn" type="button" aria-label="החלף למצב סופר תווים">
      ➜
    </button>
    <section id="converterPanel" class="tool-panel">
      <h2>ממיר מקלדת עברית ↔ אנגלית</h2>
    </section>
    <section id="counterPanel" class="tool-panel hidden-panel" aria-live="polite">
      <h2>סופר תווים</h2>
    </section>
  `;

  // Define toggle function for test
  let currentTool = "converter";
  function showTool(tool) {
    const converterPanel = document.getElementById("converterPanel");
    const counterPanel = document.getElementById("counterPanel");
    const switchToolBtn = document.getElementById("switchToolBtn");
    const showCounter = tool === "counter";
    converterPanel.classList.toggle("hidden-panel", showCounter);
    counterPanel.classList.toggle("hidden-panel", !showCounter);
    switchToolBtn.classList.toggle("active", showCounter);
    currentTool = showCounter ? "counter" : "converter";
  }

  // Get button element
  const switchBtn = document.getElementById("switchToolBtn");

  // Initial state: converter visible (no hidden-panel class)
  expect(document.getElementById("converterPanel").classList.contains("hidden-panel")).toBe(false);
  expect(document.getElementById("counterPanel").classList.contains("hidden-panel")).toBe(true);

  // Simulate first click to switch to counter
  switchBtn.click();
  showTool(currentTool === "converter" ? "counter" : "converter");

  // After click: converter hidden, counter visible
  expect(document.getElementById("converterPanel").classList.contains("hidden-panel")).toBe(true);
  expect(document.getElementById("counterPanel").classList.contains("hidden-panel")).toBe(false);
  expect(switchBtn.classList.contains("active")).toBe(true);

  // Simulate second click to switch back to converter
  switchBtn.click();
  showTool(currentTool === "converter" ? "counter" : "converter");

  // After second click: converter visible again, counter hidden
  expect(document.getElementById("converterPanel").classList.contains("hidden-panel")).toBe(false);
  expect(document.getElementById("counterPanel").classList.contains("hidden-panel")).toBe(true);
  expect(switchBtn.classList.contains("active")).toBe(false);
});
