/* Shared page behaviour: copy buttons on pre.prompt, and quizzes that shuffle their answers.
   Quiz markup: <div class="quiz" data-why="..."><p>Question</p><div class="opts">
   <button data-correct>...</button><button>...</button></div></div> */
document.querySelectorAll("pre.prompt").forEach(function (pre) {
  var text = pre.querySelector("code").textContent;
  var b = document.createElement("button");
  b.className = "copy"; b.type = "button"; b.textContent = "Copy";
  b.addEventListener("click", function () {
    navigator.clipboard.writeText(text).then(
      function () { b.textContent = "Copied"; },
      function () { b.textContent = "Select and copy"; });
    setTimeout(function () { b.textContent = "Copy"; }, 1500);
  });
  pre.appendChild(b);
});

document.querySelectorAll(".quiz").forEach(function (quiz) {
  var opts = quiz.querySelector(".opts"), buttons = Array.from(opts.children);
  for (var i = buttons.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1)), t = buttons[i]; buttons[i] = buttons[j]; buttons[j] = t;
  }
  var why = document.createElement("p");
  why.className = "why"; why.setAttribute("aria-live", "polite"); quiz.appendChild(why);
  buttons.forEach(function (b) {
    b.type = "button"; opts.appendChild(b);
    b.addEventListener("click", function () {
      var ok = b.hasAttribute("data-correct");
      b.className = ok ? "right" : "wrong";
      why.textContent = ok ? "Correct. " + quiz.dataset.why : "Not that one. Try again.";
    });
  });
});

// Checklists remember their ticks on this device. Markup: <ul class="todo" data-key="final"><li>...</li></ul>
document.querySelectorAll(".todo").forEach(function (ul) {
  var key = "prompting-flux-h3." + ul.dataset.key, saved = [];
  try { saved = JSON.parse(localStorage.getItem(key)) || []; } catch (e) {}
  Array.from(ul.children).forEach(function (li, i) {
    var label = document.createElement("label"), box = document.createElement("input"), text = document.createElement("span");
    box.type = "checkbox"; box.checked = !!saved[i];
    while (li.firstChild) text.appendChild(li.firstChild);
    label.append(box, text); li.appendChild(label);
    box.addEventListener("change", function () {
      saved = Array.from(ul.querySelectorAll("input")).map(function (b) { return b.checked; });
      try { localStorage.setItem(key, JSON.stringify(saved)); } catch (e) {}
    });
  });
});
