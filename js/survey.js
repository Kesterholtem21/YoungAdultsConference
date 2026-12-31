/* LAMP survey (survey.html). Answers go to the church's Google Form; nothing is stored on this website.

   CONNECT IT: run tools/create-survey-form.gs once (steps are in that file). It prints a FORM line; paste it over the
   one below. Until then the page says "The survey opens soon". To look at the questions before that,
   open survey.html?preview (nothing is sent).

   CHANGE A QUESTION: the wording of each choice must match the Google Form exactly, or Google drops the answer.
   Change it here AND in the Google Form. The order of the questions must match FORM.entries.
   Every question also gets an optional comments box, saved to its own question in the form (FORM.comments, same order). */
(function () {
  var FORM = {"id":"1FAIpQLSfOaAgBFrTrmO3iKcP_e53YbDQNIVSmzS-IILYWefU6_AGnug","entries":["1321633896","1477831144","486533212","383386825","906537325","1713455328","1506750990","166289119","1212336799","1052543255"],"comments":["1428858498","2017218114","697263348","293067340","669901788","1002794200","1250598410","190568685","713712169","1668639158"]};

  var QUESTIONS = [
    { q: "How was your overall experience at LAMP?",
      choices: ["Excellent", "Good", "Okay", "Poor"] },
    { q: "How much did the sessions speak to where you are in life right now?",
      choices: ["A lot", "Somewhat", "A little", "Not at all", "I didn't attend a session"] },
    { q: "How connected did you feel with other young adults?",
      choices: ["Very connected", "Somewhat connected", "A little connected", "Not connected"] },
    { q: "Which part of LAMP had the biggest impact on you?",
      choices: ["The sessions", "The labs", "Worship and prayer", "Communion, baptisms or candle lighting", "Time with other young adults"] },
    { q: "How prepared do you feel to keep growing in your faith after LAMP?",
      choices: ["Very prepared", "Somewhat prepared", "A little prepared", "Not prepared"] },
    { q: "How much did the messages and songs help you draw closer to God?",
      choices: ["A lot", "Somewhat", "A little", "Not at all"] },
    { q: "How did the schedule and food work for you?",
      choices: ["Both worked well", "The schedule needs work", "The food needs work", "Both need work"] },
    { q: "Was the $20 registration fee a good price?",
      choices: ["Yes, a great price", "Yes, a fair price", "No, a little high", "No, too high"] },
    { q: "How did the lodging and location work for you?",
      choices: ["Both worked well", "The lodging needs work", "The location needs work", "Both need work", "I didn't stay overnight"] },
    { q: "Would you come to LAMP again?",
      choices: ["Definitely", "Probably", "Not sure", "Probably not"] }
  ];

  var form = document.getElementById("survey");
  if (!form) return;
  var list = document.getElementById("survey-questions");
  var status = document.getElementById("survey-status");
  var button = form.querySelector("button");
  var soon = document.getElementById("survey-soon");
  var thanks = document.getElementById("survey-thanks");
  var preview = /[?&]preview\b/.test(location.search);
  var connected = !!FORM.id && FORM.entries.length === QUESTIONS.length &&
    !!FORM.comments && FORM.comments.length === QUESTIONS.length;

  if (!connected && !preview) { soon.hidden = false; return; }

  QUESTIONS.forEach(function (item, i) {
    var set = document.createElement("fieldset"), legend = document.createElement("legend"), num = document.createElement("span");
    num.className = "num"; num.textContent = i + 1;
    legend.appendChild(num);
    legend.appendChild(document.createTextNode(" " + item.q));
    set.appendChild(legend);
    item.choices.forEach(function (choice) {
      var label = document.createElement("label"), input = document.createElement("input");
      input.type = "radio"; input.name = "q" + i; input.value = choice;
      label.appendChild(input);
      label.appendChild(document.createTextNode(choice));
      set.appendChild(label);
    });
    var note = document.createElement("div"), noteLabel = document.createElement("label"), box = document.createElement("textarea");
    note.className = "comment";
    noteLabel.htmlFor = box.id = box.name = "c" + i;
    noteLabel.textContent = "Additional comments (optional)";
    box.rows = 2; box.maxLength = 2000;
    note.appendChild(noteLabel); note.appendChild(box);
    set.appendChild(note);
    list.appendChild(set);
  });
  form.hidden = false;
  if (preview) status.textContent = "Preview: answers will not be sent.";

  function done() {
    form.hidden = true;
    thanks.hidden = false;
    thanks.focus();
    thanks.scrollIntoView({ block: "center" });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var body = new URLSearchParams(), answered = 0;
    QUESTIONS.forEach(function (item, i) {
      var picked = form.querySelector('input[name="q' + i + '"]:checked');
      if (picked) { answered++; body.append("entry." + FORM.entries[i], picked.value); }
      var comment = form.elements["c" + i].value.trim();
      if (comment) { answered++; body.append("entry." + FORM.comments[i], comment); }
    });
    if (!answered) { status.textContent = "Answer at least one question first."; return; }
    if (preview) { done(); return; }

    button.disabled = true;
    status.textContent = "Sending\u2026";
    // "no-cors": Google accepts the answers but does not let this page read its reply, so only a lost connection shows as an error.
    // "omit": no Google cookies are sent, so a signed-in person stays anonymous.
    fetch("https://docs.google.com/forms/d/e/" + FORM.id + "/formResponse", {
      method: "POST", mode: "no-cors", credentials: "omit", body: body
    }).then(done, function () {
      button.disabled = false;
      status.textContent = "Your answers didn't send. Check your connection, then try again.";
    });
  });
})();
