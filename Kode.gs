function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
      .setTitle('WhatsApp GS Chat')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function uploadFile(base64Data) {
  try {
    var parts = base64Data.split(',');
    var mime = parts[0].match(/:(.*?);/)[1];
    var encodedData = parts[1];
    var decoded = Utilities.base64Decode(encodedData);
    
    var ext = mime.split('/')[1] || 'jpg';
    var blob = Utilities.newBlob(decoded, mime, "file." + ext);

    var payload = {
      "reqtype": "fileupload",
      "fileToUpload": blob
    };

    var options = {
      "method": "post",
      "payload": payload,
      "muteHttpExceptions": true
    };

    var response = UrlFetchApp.fetch("https://catbox.moe/user/api.php", options);
    var fileUrl = response.getContentText();
    
    if (fileUrl.includes("https://files.catbox.moe/")) {
      return fileUrl;
    }
    return null;
  } catch (e) {
    return null;
  }
}

function sendMessage(user, msg, fileUrl) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheets()[0];
    var type = fileUrl ? "image" : "";
    sheet.appendRow([new Date(), user, msg, fileUrl, type]);
    return true;
  } catch (e) {
    return false;
  }
}

function getMessages() {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheets()[0];
    var data = sheet.getDataRange().getValues();
    if (data.length === 0) return [];
    
    return data.map(function(row) {
      return [
        row[0] instanceof Date ? row[0].toISOString() : row[0],
        row[1] || "Anonim",
        row[2] || "",
        row[3] || "",
        row[4] || ""
      ];
    });
  } catch (e) {
    return [];
  }
}
