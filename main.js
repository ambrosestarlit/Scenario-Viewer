const fileInput = document.getElementById("fileInput");
const textInput = document.getElementById("textInput");
const loadButton = document.getElementById("loadButton");
const viewer = document.getElementById("viewer");

loadButton.addEventListener("click", () => {
  if (fileInput.files.length > 0) {
    const reader = new FileReader();
    reader.onload = function (e) {
      displayText(e.target.result);
    };
    reader.readAsText(fileInput.files[0], "UTF-8");
  } else if (textInput.value.trim()) {
    displayText(textInput.value);
  } else {
    alert("テキストを入力するか、ファイルを選択してください。");
  }
});

function displayText(text) {
  viewer.innerHTML = "";
  const lines = text.split(/\r?\n/);
  lines.forEach((line) => {
    const div = document.createElement("div");

    if (line.startsWith("【シーン")) {
      div.classList.add("line", "scene-ja");
    } else if (line.startsWith("【Scene")) {
      div.classList.add("line", "scene-en");
    } else {
      div.classList.add("line");
    }

    div.textContent = line;
    viewer.appendChild(div);
  });
}
const headerToggle = document.getElementById("headerToggle");
const inputArea = document.getElementById("inputArea");

headerToggle.addEventListener("click", () => {
  inputArea.classList.toggle("hidden");
});
