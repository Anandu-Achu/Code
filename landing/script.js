// Fake collaborative snippet rendered into the hero editor mockup
const lines = [
  { t: "def ", c: "kw" }, { t: "merge_changes", c: "fn" }, { t: "(session, delta):\n" },
  { t: "    " }, { t: "\"\"\"Apply an incoming edit to the shared buffer.\"\"\"\n", c: "cm" },
  { t: "    if ", c: "kw" }, { t: "not " }, { t: "session.", }, { t: "is_locked", c: "fn" }, { t: "():\n" },
  { t: "        session.buffer.", }, { t: "apply", c: "fn" }, { t: "(delta)\n" },
  { t: "        broadcast(session.room, ", }, { t: "\"sync\"", c: "str" }, { t: ", delta)\n" },
  { t: "    return ", c: "kw" }, { t: "session.buffer\n" },
];

const target = document.getElementById("code-target");
const gutter = document.getElementById("gutter");

function renderGutter(lineCount){
  gutter.innerHTML = "";
  for(let i=1;i<=lineCount;i++){
    const n = document.createElement("div");
    n.textContent = i;
    n.style.cssText = "font-family:var(--font-mono);font-size:12px;color:#3a3d52;text-align:right;padding-right:12px;line-height:1.9;";
    gutter.appendChild(n);
  }
}

function typeSnippet(){
  target.innerHTML = "";
  let full = "";
  lines.forEach(seg => {
    if(seg.c) full += `<span class="${seg.c}">${seg.t}</span>`;
    else full += seg.t;
  });
  const totalLines = full.split("\n").length;
  renderGutter(totalLines);

  // Simple full-text reveal via width clip for a lightweight typewriter feel
  let i = 0;
  const plain = lines.map(s => s.t).join("");
  const charSteps = plain.length;
  let built = "";
  let segIndex = 0, charIndex = 0;

  function step(){
    if(segIndex >= lines.length){
      setTimeout(typeSnippet, 2600); // loop
      return;
    }
    const seg = lines[segIndex];
    charIndex++;
    if(charIndex > seg.t.length){
      segIndex++; charIndex = 0;
      step();
      return;
    }
    built = "";
    for(let s=0; s<segIndex; s++){
      const l = lines[s];
      built += l.c ? `<span class="${l.c}">${l.t}</span>` : l.t;
    }
    const partial = seg.t.slice(0, charIndex);
    built += seg.c ? `<span class="${seg.c}">${partial}</span>` : partial;
    target.innerHTML = built + `<span class="type-caret">|</span>`;
    setTimeout(step, 18);
  }
  step();
}

typeSnippet();

// subtle drift for the remote collaborator cursors
const c1 = document.getElementById("cursor-1");
const c2 = document.getElementById("cursor-2");
if(c1 && c2){
  setInterval(() => {
    c1.style.top = (56 + Math.random()*140) + "px";
  }, 3200);
  setInterval(() => {
    c2.style.top = (56 + Math.random()*140) + "px";
  }, 4100);
}
