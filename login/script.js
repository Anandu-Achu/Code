const termBody = document.getElementById("terminal-body");
const bootLines = [
  { text: "$ connecting to codesphere...", cls: "" },
  { text: "✓ websocket handshake complete", cls: "ok" },
  { text: "✓ session channel open", cls: "ok" },
  { text: "waiting for authentication...", cls: "warn" },
];

let li = 0;
function playBoot(){
  termBody.innerHTML = "";
  li = 0;
  const interval = setInterval(() => {
    if(li >= bootLines.length){ clearInterval(interval); return; }
    const div = document.createElement("div");
    div.className = "line " + bootLines[li].cls;
    div.textContent = bootLines[li].text;
    termBody.appendChild(div);
    li++;
  }, 450);
}
playBoot();

const form = document.getElementById("login-form");
const submitBtn = document.getElementById("submit-btn");

form.addEventListener("submit", function(e){
  e.preventDefault();
  submitBtn.disabled = true;
  submitBtn.textContent = "Authenticating...";

  const line = document.createElement("div");
  line.className = "line ok";
  line.textContent = "✓ credentials verified — redirecting";
  termBody.appendChild(line);

  setTimeout(() => {
    window.location.href = "../dashboard/index.html";
  }, 850);
});

document.getElementById("guest-btn").addEventListener("click", function(){
  submitBtn.disabled = true;
  window.location.href = "../dashboard/index.html";
});

document.getElementById("signup-link").addEventListener("click", function(e){
  e.preventDefault();
  alert("Registration isn't wired up in this prototype yet — use Sign in or Continue as guest to preview the dashboard.");
});
