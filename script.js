function openMainTab(evt, tabName) {
  const tabcontent = document.getElementsByClassName("tab-content");
  for (let i = 0; i < tabcontent.length; i++) tabcontent[i].classList.remove("active");

  const tabbtns = document.getElementsByClassName("tab-btn");
  for (let i = 0; i < tabbtns.length; i++) tabbtns[i].classList.remove("active");

  document.getElementById(tabName).classList.add("active");
  evt.currentTarget.classList.add("active");
}

function openSubTab(evt, subName) {
  const subtabs = document.getElementsByClassName("sub-tab-content");
  for (let i = 0; i < subtabs.length; i++) subtabs[i].classList.remove("active");

  const subbtns = document.getElementsByClassName("sub-tab-btn");
  for (let i = 0; i < subbtns.length; i++) subbtns[i].classList.remove("active");

  document.getElementById(subName).classList.add("active");
  evt.currentTarget.classList.add("active");
}

function showTab(tabId) {
  document.querySelectorAll('section').forEach(sec => sec.classList.add('hidden'));
  document.getElementById(tabId).classList.remove('hidden');
}

async function askAI() {
  const question = document.getElementById("question").value.trim();
  const answerBox = document.getElementById("answer");
  answerBox.innerText = "Thinking -.-";

  if (question.toLowerCase() === "what makes your product sustainable?") {
    const text = "Our fermentation process reduces agricultural waste by 40% while improving feed quality.";
    await typeText(answerBox, text);
    return;
  }

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer YOUR_API_KEY"
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "Bạn là chuyên gia về công nghệ lên men bán rắn ở đậu phụ." },
        { role: "user", content: question }
      ]
    })
  });

  const data = await response.json();
  const text = data.choices[0].message.content;
  await typeText(answerBox, text);
}

async function typeText(element, text) {
  element.innerText = "";
  for (let i = 0; i < text.length; i++) {
    element.innerText += text.charAt(i);
    await new Promise(resolve => setTimeout(resolve, 30));
  }
}