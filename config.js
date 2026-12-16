// Settings for the Hormony House Ledger app. See SETUP.md.
window.CONFIG = {
  // Application (client) ID from your Microsoft app registration (SETUP.md, step 2).
  CLIENT_ID: '1f7292cb-c413-48e3-b150-31ebd576ad28',

  // Where the ledger is inside your OneDrive, with folders separated by /.
  FILE_PATH: 'Hormony House Expenses/Hormony House Purchases.xlsx',

  // A folder next to the ledger that gets one backup copy on each day you make changes.
  // Set to '' to turn daily backups off.
  BACKUP_FOLDER: 'Backups',

  // Microsoft endpoints for personal accounts (Microsoft 365 Family). Leave as they are.
  AUTHORITY: 'https://login.microsoftonline.com/consumers/oauth2/v2.0',
  GRAPH: 'https://graph.microsoft.com/v1.0',
};
