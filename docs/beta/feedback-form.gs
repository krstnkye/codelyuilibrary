/**
 * Codely private beta feedback form builder (Google Apps Script).
 * 1. Open https://script.google.com while signed in to the Google account that should own the feedback.
 * 2. New project -> paste this file -> Run createCodelyBetaFeedbackForm -> allow access to Google Forms.
 * 3. Open View -> Logs (or Execution log). Copy the "Share this link" URL into CODELY_BETA_FEEDBACK_URL on Render.
 * The form collects no email addresses and asks for no names. Responses go to the form owner's Google Forms.
 */
function createCodelyBetaFeedbackForm() {
  var form = FormApp.create('Codely private beta feedback');
  form.setDescription('Thank you for testing Codely. Every question is optional unless marked required. ' +
    'Please do not include passwords, client information or other confidential details.');
  form.setCollectEmail(false);
  form.setAllowResponseEdits(false);
  form.setLimitOneResponsePerUser(false);
  form.setConfirmationMessage('Thank you. Your feedback was received by the Codely team.');

  form.addTextItem().setTitle('Tester ID (optional)').setHelpText('For example tester07. Helps us group your answers. Leave empty to stay anonymous.');
  form.addMultipleChoiceItem().setTitle('How do you know the founder? (optional)').setChoiceValues(['Friend', 'Classmate', 'Professor', 'Other']);
  form.addMultipleChoiceItem().setTitle('What are you reporting?').setChoiceValues(['General feedback', 'A bug or glitch', 'Both']).setRequired(true);

  form.addPageBreakItem().setTitle('Your experience');
  form.addParagraphTextItem().setTitle('First impressions').setHelpText('What did you think in the first few minutes?');
  scale(form, 'Visual design');
  scale(form, 'Ease of navigation');
  scale(form, 'Usefulness of the features');
  scale(form, 'Quality of the components');
  scale(form, 'Loading speed');
  scale(form, 'How well it works on your phone or tablet');
  form.addParagraphTextItem().setTitle('Was anything confusing?').setHelpText('A page, button or feature that did not do what you expected.');
  form.addParagraphTextItem().setTitle('What would you improve or add?');

  form.addPageBreakItem().setTitle('Subscription');
  form.addMultipleChoiceItem().setTitle('Would you subscribe to Codely when it launches?').setChoiceValues(['Yes', 'Maybe', 'No']);
  form.addTextItem().setTitle('What monthly subscription price would feel fair to you?').setHelpText('Any amount, in your own currency. Codely will be subscription-only.');

  form.addPageBreakItem().setTitle('Bug report').setHelpText('Fill this in if you found a bug. Skip it otherwise.');
  form.addTextItem().setTitle('Affected page').setHelpText('For example Components, Playground, AI Studio, or the address shown in your browser.');
  form.addParagraphTextItem().setTitle('What did you expect to happen?');
  form.addParagraphTextItem().setTitle('What actually happened?');
  form.addMultipleChoiceItem().setTitle('Device').setChoiceValues(['Desktop or laptop', 'Phone', 'Tablet']).showOtherOption(true);
  form.addTextItem().setTitle('Browser').setHelpText('For example Chrome, Safari, Edge or Firefox.');
  form.addParagraphTextItem().setTitle('Steps to reproduce').setHelpText('1. Go to ...  2. Click ...  3. See ...');
  form.addTextItem().setTitle('Screenshot link (optional)').setHelpText('Upload a screenshot to Google Drive or another service and paste a view link. Remove anything private first.');

  Logger.log('Edit the form: ' + form.getEditUrl());
  Logger.log('Share this link (CODELY_BETA_FEEDBACK_URL): ' + form.getPublishedUrl());
}
function scale(form, title) {
  form.addScaleItem().setTitle(title).setBounds(1, 5).setLabels('Poor', 'Excellent');
}
