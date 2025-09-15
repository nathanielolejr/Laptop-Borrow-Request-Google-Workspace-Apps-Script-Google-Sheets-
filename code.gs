function doGet() {
  return HtmlService.createHtmlOutputFromFile('form');
}

function submitFormData(formData) {
    var ss = SpreadsheetApp.openById('YOUR_SPREADSHEET_ID_HERE');
    var sheet = ss.getSheetByName('Sheet1'); 

    if (!sheet) {
        Logger.log("Sheet1 not found!");
        return "Error: Sheet1 not found!";
    }

    var lastRow = sheet.getLastRow() + 1;

    var newRow = [
        new Date(),
        formData.name || "",
        formData.email || "",
        formData.department || "",
        formData.site || "",
        formData.purpose || ""
    ];

    sheet.getRange(lastRow, 1, 1, newRow.length).setValues([newRow]);
    sendEmailNotification(formData);

    return "Success";
}

function sendEmailNotification(formData) {
    var emailSubject = 'Laptop Borrow Request';
    var template = HtmlService.createTemplateFromFile('emailTemplate');

    template.name = formData['name'];
    template.email = formData['email'];
    template.department = formData['department'];
    template.site = formData['site'];
    template.purpose = formData['purpose'];

    var emailBody = template.evaluate().getContent();

    MailApp.sendEmail({
        to: 'YOUR_NOTIFICATION_EMAIL@domain.com',
        subject: emailSubject,
        body: emailBody,
        htmlBody: emailBody,
        replyTo: formData['email']
    });
}

function getUserEmail() {
    return Session.getActiveUser().getEmail();
}

function getDropdownData() {
    var ss = SpreadsheetApp.openById('YOUR_SPREADSHEET_ID_HERE');
    var lovSheet = ss.getSheetByName("LoV");

    if (!lovSheet) {
        Logger.log("LoV sheet not found!");
        return { departments: [], sites: [] };
    }

    var departments = lovSheet.getRange("D2:D").getValues().flat().filter(String);
    var sites = lovSheet.getRange("H2:H").getValues().flat().filter(String);
    
    return { departments, sites };
}
