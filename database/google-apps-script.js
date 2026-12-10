/**
 * ============================================================================
 * GOOGLE APPS SCRIPT - BACKEND BUKU TAMU & RSVP UNDANGAN PERNIKAHAN DIGITAL
 * ============================================================================
 * Cara Pemasangan:
 * 1. Buka Google Sheets baru (https://sheets.new).
 * 2. Beri nama sheet pertama: "Ucapan" (tanpa tanda kutip).
 * 3. Buat header pada baris 1 (Kolom A1 sampai D1):
 *    A1: Timestamp | B1: Nama | C1: Kehadiran | D1: Ucapan
 * 4. Klik menu Ekstensi (Extensions) -> Apps Script.
 * 5. Hapus seluruh kode bawaan, lalu tempel (paste) seluruh kode ini.
 * 6. Klik Deploy -> New deployment -> Pilih jenis: Web app.
 *    - Execute as: Me (Saya)
 *    - Who has access: Anyone (Siapa saja)
 * 7. Salin URL Web App yang muncul, lalu tempelkan ke dalam file `config.js`
 *    pada bagian `guestbook.googleScriptUrl`.
 */

const SHEET_NAME = "Ucapan";

function getTargetSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(["Timestamp", "Nama", "Kehadiran", "Ucapan"]);
  }
  return sheet;
}

/**
 * Mengambil seluruh daftar ucapan (GET Request)
 */
function doGet(e) {
  try {
    const sheet = getTargetSheet();
    const lastRow = sheet.getLastRow();

    if (lastRow <= 1) {
      return createJsonResponse({ status: "success", data: [] });
    }

    const values = sheet.getRange(2, 1, lastRow - 1, 4).getValues();
    const messages = values
      .map(function (row) {
        return {
          timestamp: String(row[0] || ""),
          name: String(row[1] || "Tamu Undangan"),
          attendance: String(row[2] || "Hadir"),
          message: String(row[3] || "")
        };
      })
      .filter(function (item) {
        return item.name !== "" && item.message !== "";
      })
      .reverse(); // Ucapan terbaru tampil di paling atas

    return createJsonResponse({ status: "success", data: messages });
  } catch (err) {
    return createJsonResponse({ status: "error", message: err.toString() });
  }
}

/**
 * Menyimpan ucapan & RSVP baru ke Google Sheets (POST Request)
 */
function doPost(e) {
  try {
    const sheet = getTargetSheet();
    const rawBody = e.postData ? e.postData.contents : "{}";
    const payload = JSON.parse(rawBody);

    const timestamp = payload.timestamp || Utilities.formatDate(new Date(), "Asia/Jakarta", "dd MMM yyyy, HH:mm");
    const name = String(payload.name || "Anonim").trim().substring(0, 100);
    const attendance = String(payload.attendance || "Hadir").trim();
    const message = String(payload.message || "").trim().substring(0, 600);

    if (!name || !message) {
      return createJsonResponse({ status: "error", message: "Nama dan ucapan wajib diisi." });
    }

    sheet.appendRow([timestamp, name, attendance, message]);

    return createJsonResponse({
      status: "success",
      message: "Ucapan berhasil disimpan.",
      data: { timestamp: timestamp, name: name, attendance: attendance, message: message }
    });
  } catch (err) {
    return createJsonResponse({ status: "error", message: err.toString() });
  }
}

function createJsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
