const form = document.querySelector("#love-form");
const result = document.querySelector("#result");
const statusEl = document.querySelector("#status");
const submit = document.querySelector("#submit");
const messages = [
  "A mysterious start. The plot is still loading. 👀",
  "Cute potential! Keep it kind and see what happens. 💗",
  "The vibes are vibing… but this is still just for fun. ✨",
  "Main-character energy detected. Be brave and be respectful. 💌",
  "A rom-com could be forming. Communication is the real magic. 🎬"
];

function scoreFor(a,b){
  // Stable playful score for the same pair; not a measure of real feelings.
  const s = (a.trim().toLowerCase()+"|"+b.trim().toLowerCase());
  let h = 0;
  for(let i=0;i<s.length;i++) h = (h*31 + s.charCodeAt(i)) >>> 0;
  return 35 + (h % 66);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const yourName = document.querySelector("#yourName").value.trim();
  const crushName = document.querySelector("#crushName").value.trim();
  if(!yourName || !crushName || !document.querySelector("#consent").checked) return;
  submit.disabled = true;
  statusEl.textContent = "Calculating…";
  const score = scoreFor(yourName, crushName);
  document.querySelector("#percent").textContent = score;
  document.querySelector("#message").textContent = messages[score % messages.length];
  result.hidden = false;
  try {
    const response = await fetch("/api/submit", {
      method:"POST", headers:{"Content-Type":"application/json"},
      body:JSON.stringify({yourName, crushName, score})
    });
    if(!response.ok) throw new Error("Submission failed");
    statusEl.textContent = "Your result is ready. 💌";
  } catch {
    statusEl.textContent = "The result works, but the Telegram notification could not be sent.";
  } finally {
    submit.disabled = false;
  }
});
document.querySelector("#again").addEventListener("click",()=>{
  form.reset(); result.hidden=true; statusEl.textContent="";
  document.querySelector("#yourName").focus();
});
