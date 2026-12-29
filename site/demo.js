// Shows what the Android app says and does for each voice command.
// The replies match the text spoken in MyAccessibilityService.kt.
const replies = {
  "open whatsapp": ["WhatsApp", "Finds the installed app with that name, opens it, then announces its name."],
  "open youtube and search cats": ["Searching YouTube for cats", "Opens the YouTube app straight on the search results."],
  "open whatsapp and search john": ["Searching WhatsApp for john", "Opens WhatsApp, finds the search box on screen and types the name."],
  "search weather in mumbai": ["Searching the web for weather in mumbai", "Searches the web, unless YouTube or WhatsApp is already open."],
  "call john": ["Opening dialer for john", "Looks up the contact and opens the dialer. The user presses call, so a misheard name never rings anyone."],
};
const buttons = document.querySelectorAll(".commands button");
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    const [says, does] = replies[button.dataset.command];
    document.getElementById("says").textContent = says;
    document.getElementById("does").textContent = does;
  });
});
