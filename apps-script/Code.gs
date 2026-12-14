/**
 * SaloWay — веб-приложение Google Apps Script.
 * Код интерфейса загружается с GitHub Pages и данных не содержит.
 * Данные — файл saloway-data.json в папке исследования на Google Drive.
 * Развёртывание: «Выполнять от имени» = пользователь, который открывает приложение,
 * поэтому карту видят только те, у кого есть доступ к папке, а править — те, кто может её редактировать.
 */
const FOLDER_ID = 'ВСТАВЬТЕ_ID_ПАПКИ';
const DATA_NAME = 'saloway-data.json';

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('SaloWay')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function dataFile_() {
  let folder;
  try { folder = DriveApp.getFolderById(FOLDER_ID); folder.getName(); }
  catch (e) { throw new Error('NO_ACCESS'); }
  const it = folder.getFilesByName(DATA_NAME);
  return { folder: folder, file: it.hasNext() ? it.next() : null };
}

function canEdit_(d) {
  const id = d.file ? d.file.getId() : FOLDER_ID;
  try {
    const r = UrlFetchApp.fetch('https://www.googleapis.com/drive/v3/files/' + id +
      '?fields=capabilities(canEdit,canAddChildren)&supportsAllDrives=true',
      { headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() }, muteHttpExceptions: true });
    if (r.getResponseCode() === 200) {
      const c = JSON.parse(r.getContentText()).capabilities || {};
      return d.file ? !!c.canEdit : !!c.canAddChildren;
    }
  } catch (e) {}
  try {
    const a = (d.file || d.folder).getAccess(Session.getActiveUser());
    return a === DriveApp.Permission.EDIT || a === DriveApp.Permission.OWNER || a === DriveApp.Permission.ORGANIZER || a === DriveApp.Permission.FILE_ORGANIZER;
  } catch (e) { return false; }
}

function getData() {
  const d = dataFile_();
  return {
    data: d.file ? d.file.getBlob().getDataAsString('UTF-8') : null,
    rev: d.file ? String(d.file.getLastUpdated().getTime()) : null,
    canEdit: canEdit_(d)
  };
}

function saveData(json, rev) {
  const d = dataFile_();
  if (!canEdit_(d)) throw new Error('READ_ONLY');
  JSON.parse(json);
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    let f = d.file;
    if (f && rev && String(f.getLastUpdated().getTime()) !== String(rev)) throw new Error('CONFLICT');
    if (f) f.setContent(json); else f = d.folder.createFile(DATA_NAME, json, 'application/json');
    return { rev: String(DriveApp.getFileById(f.getId()).getLastUpdated().getTime()) };
  } finally { lock.releaseLock(); }
}
