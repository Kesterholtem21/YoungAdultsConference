/* Creates the Google Form that collects the LAMP survey answers. Run it once.

   1. Sign in to the Google account that should own the form.
   2. Go to https://script.google.com and choose New project.
   3. Delete what is there, paste in this whole file, and press Save, then Run.
   4. Google asks for permission to manage your forms: allow it. (It may say the app is unverified, because you just wrote it.)
   5. The log shows a line starting with "var FORM =". Paste it over the same line in js/survey.js.

   The answers show up in the form's Responses tab, with a button there to open them as a Google Sheet.
   Running this twice makes a second form. */
var SHARE_WITH = "katie@ybfree.org";

function createSurveyForm() {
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

  var form = FormApp.create("LAMP Conference Survey");
  form.setDescription("Anonymous feedback on LAMP, Jan 1-2, 2027.");
  form.setCollectEmail(false);
  try { form.setRequireLogin(false); } catch (e) { /* only exists on Google Workspace accounts */ }

  var items = [], notes = [];
  QUESTIONS.forEach(function (item) {
    items.push(form.addMultipleChoiceItem().setTitle(item.q).setChoiceValues(item.choices).setRequired(false));
    notes.push(form.addParagraphTextItem().setTitle("Comments: " + item.q).setRequired(false));
  });
  if (form.setPublished) form.setPublished(true);

  function entryId(item, answer) {
    var url = form.createResponse().withItemResponse(item.createResponse(answer)).toPrefilledUrl();
    return url.match(/entry\.(\d+)=/)[1];
  }
  var entries = items.map(function (item, i) { return entryId(item, QUESTIONS[i].choices[0]); });
  var comments = notes.map(function (item) { return entryId(item, "test"); });
  var id = form.getPublishedUrl().match(/\/d\/e\/([^\/]+)/)[1];

  Logger.log("Paste this line into js/survey.js:\n\n  var FORM = " + JSON.stringify({ id: id, entries: entries, comments: comments }) + ";\n");
  Logger.log("See the answers here (Responses tab): " + form.getEditUrl());

  // Lets Katie open the form and read the answers from her own account
  try {
    form.addEditor(SHARE_WITH);
    Logger.log("Shared with " + SHARE_WITH);
  } catch (e) {
    Logger.log("Could not share with " + SHARE_WITH + ". Open the form and add her as an editor by hand. (" + e.message + ")");
  }
}
