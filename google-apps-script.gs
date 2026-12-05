/**
 * Secret Santa – réception des idées de cadeaux dans une Google Sheet.
 * À coller dans Extensions > Apps Script depuis TA Google Sheet.
 */

// 1) Choisis un mot de passe de ton choix (à recopier dans la page admin)
const ADMIN_KEY = 'CHANGE-MOI';

// Nom de l'onglet créé automatiquement dans la Sheet
const SHEET_NAME = 'Idées';

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(['Date', 'Tirage', 'Participant', 'Idées de cadeaux', 'Clé', 'Id tirage']);
    sh.setFrozenRows(1);
    sh.setColumnWidth(4, 420);
  }
  return sh;
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// Appelé par la page des participants : ajoute ou met à jour la ligne de la personne
function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const name = String(d.name || '').trim().slice(0, 80);
    const draw = String(d.draw || '').trim().slice(0, 80);
    const id = String(d.drawId || '').trim().slice(0, 40);
    const wish = String(d.wish || '').trim().slice(0, 2000);
    if (!name || !wish) return out_({ ok: false, error: 'vide' });

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    const sh = sheet_();
    const key = (id + '|' + name).toLowerCase();
    const last = sh.getLastRow();
    const keys = last > 1 ? sh.getRange(2, 5, last - 1, 1).getValues().map(r => r[0]) : [];
    const i = keys.indexOf(key);
    const row = [new Date(), draw, name, wish, key, id];
    if (i >= 0) sh.getRange(i + 2, 1, 1, 6).setValues([row]);
    else sh.appendRow(row);
    lock.releaseLock();
    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  }
}

// Appelé par la page admin (avec la clé) : renvoie toutes les idées
function doGet(e) {
  if (!e.parameter.key || e.parameter.key !== ADMIN_KEY) return out_({ ok: false, error: 'clé invalide' });
  const sh = sheet_();
  const n = sh.getLastRow() - 1;
  if (n < 1) return out_({ ok: true, rows: [] });
  const rows = sh.getRange(2, 1, n, 6).getValues()
    .map(r => ({ draw: r[1], name: r[2], wish: r[3], drawId: r[5] }));
  return out_({ ok: true, rows: rows });
}
