// Line numbers for the code block
const codeBlock = document.getElementById("code-block");
const gutter = document.getElementById("gutter");
const lineCount = codeBlock.textContent.split("\n").length;
gutter.innerHTML = Array.from({length: lineCount}, (_, i) => `<div>${i+1}</div>`).join("");

// Simulated "Run" -> console output
const runBtn = document.getElementById("run-btn");
const consoleBody = document.getElementById("console-body");

runBtn.addEventListener("click", () => {
  consoleBody.innerHTML = `<div class="line">$ python session.py</div>`;
  runBtn.disabled = true;
  runBtn.textContent = "Running…";

  setTimeout(() => {
    consoleBody.innerHTML += `<div class="line ok">✓ process exited with code 0</div>`;
    consoleBody.innerHTML += `<div class="line">&gt;&gt;&gt; Session ready. Buffer synced across 3 collaborators.</div>`;
    runBtn.disabled = false;
    runBtn.textContent = "▶ Run";
  }, 900);
});

document.getElementById("clear-console").addEventListener("click", () => {
  consoleBody.innerHTML = `<div class="line muted">Run to see output here.</div>`;
});

// Sign out
document.getElementById("logout-btn").addEventListener("click", () => {
  window.location.href = "../login/index.html";
});

// Drift the remote collaborator cursor a little, like a live edit
const cursor = document.querySelector(".remote-cursor");
if(cursor){
  const positions = [
    {top: 118, left: 180},
    {top: 78, left: 260},
    {top: 198, left: 140},
  ];
  let idx = 0;
  setInterval(() => {
    idx = (idx + 1) % positions.length;
    cursor.style.top = positions[idx].top + "px";
    cursor.style.left = positions[idx].left + "px";
  }, 3000);
}

// File tree: clicking a file just toggles the "active" highlight
document.querySelectorAll(".file-tree .file").forEach(el => {
  el.addEventListener("click", () => {
    document.querySelectorAll(".file-tree .file").forEach(f => f.classList.remove("active"));
    el.classList.add("active");
  });
});
