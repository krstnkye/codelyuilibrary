/* Optional Google Apps Script helper recovered from the private-beta workstream.
   Running this is a separate owner action; Codely does not deploy or connect it automatically. */
function createCodelyBetaFeedbackForm() {
  var form = FormApp.create('Codely controlled beta feedback');
  form.setDescription('Share a bug, accessibility problem or workflow suggestion. Do not include passwords, invitation codes, customer data or confidential project content.');
  form.setCollectEmail(false);
  form.addMultipleChoiceItem().setTitle('What are you sharing?').setChoiceValues(['Bug', 'Accessibility problem', 'Confusing workflow', 'Suggestion', 'Other']).setRequired(true);
  form.addTextItem().setTitle('Which Codely page or tool were you using?').setRequired(true);
  form.addParagraphTextItem().setTitle('What happened, and what did you expect?').setRequired(true);
  form.addMultipleChoiceItem().setTitle('How much did this affect your work?').setChoiceValues(['Blocked me', 'Major problem', 'Minor problem', 'Suggestion only']).setRequired(true);
  form.addTextItem().setTitle('Optional screenshot link (do not include private data)').setRequired(false);
  form.addParagraphTextItem().setTitle('Anything else?').setRequired(false);
  Logger.log('Edit form: ' + form.getEditUrl());
  Logger.log('Share form: ' + form.getPublishedUrl());
}
