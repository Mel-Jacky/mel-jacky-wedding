/*
  JACKY & MEL RSVP BACKEND
  1) Create a Google Sheet.
  2) Create two tabs named Invites and RSVPs.
  3) Invites headers (row 1): code | guestName | maxGuests | active
  4) RSVPs headers (row 1): submittedAt | code | guestName | attending | guestCount | companions | phone
  5) Paste this code into Extensions > Apps Script.
  6) Set SPREADSHEET_ID below, save, and deploy as a Web App.
*/
const SPREADSHEET_ID = "PASTE_YOUR_GOOGLE_SHEET_ID_HERE";

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const action = String(data.action || "");
    const code = String(data.code || "").trim().toUpperCase();
    if (!code) return json({ok:false, message:"Please enter your invitation code."});

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const inviteSheet = ss.getSheetByName("Invites");
    const rsvpSheet = ss.getSheetByName("RSVPs");
    if (!inviteSheet || !rsvpSheet) return json({ok:false, message:"The RSVP spreadsheet is not configured correctly."});

    const inviteRows = inviteSheet.getDataRange().getValues();
    const match = inviteRows.slice(1).find(row =>
      String(row[0]).trim().toUpperCase() === code &&
      String(row[3]).toLowerCase() !== "false" &&
      String(row[3]).toLowerCase() !== "no"
    );
    if (!match) return json({ok:false, message:"That invitation code was not found. Please check the code on your invitation."});

    const invitedName = String(match[1] || "").trim();
    const maxGuests = Math.max(1, Number(match[2]) || 1);
    if (action === "check") return json({ok:true, guestName:invitedName, maxGuests:maxGuests});

    if (action !== "submit") return json({ok:false, message:"Invalid request."});
    const guestName = String(data.guestName || "").trim();
    const attending = String(data.attending || "");
    const guestCount = attending === "yes" ? Number(data.guestCount) : 0;
    if (!guestName || (attending !== "yes" && attending !== "no")) {
      return json({ok:false, message:"Please complete the required fields."});
    }
    if (attending === "yes" && (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > maxGuests)) {
      return json({ok:false, message:"The guest count exceeds the number allowed for this invitation."});
    }

    // Replace previous response for the same invitation code, avoiding duplicate active RSVPs.
    const existing = rsvpSheet.getDataRange().getValues();
    for (let i = existing.length - 1; i >= 1; i--) {
      if (String(existing[i][1]).trim().toUpperCase() === code) rsvpSheet.deleteRow(i + 1);
    }
    rsvpSheet.appendRow([
      new Date(), code, guestName, attending, guestCount,
      String(data.companions || "").trim(), String(data.phone || "").trim()
    ]);
    return json({ok:true, message:"Thank you! Your RSVP has been received."});
  } catch (err) {
    return json({ok:false, message:"Something went wrong while saving your RSVP. Please try again."});
  }
}

function doGet() {
  return json({ok:true, message:"Jacky & Mel RSVP service is running."});
}
function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
