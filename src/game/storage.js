/* Names, pictures and results stay in this browser (IndexedDB); nothing is ever sent anywhere. */
const DB = 'party-game';
const TABLE = 'games';
const promised = (request) =>
  new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
let opening = null;
const openDb = () => {
  if (!opening) {
    const request = indexedDB.open(DB, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(TABLE);
    opening = promised(request);
  }
  return opening;
};
export async function loadGame(mode) {
  const db = await openDb();
  return promised(db.transaction(TABLE).objectStore(TABLE).get(mode));
}
export async function saveGame(mode, state) {
  const db = await openDb();
  return promised(db.transaction(TABLE, 'readwrite').objectStore(TABLE).put(state, mode));
}
