const DB_KEY = 'techsave_db';

function initDB() {
    if (!localStorage.getItem(DB_KEY)) {
        localStorage.setItem(DB_KEY, JSON.stringify({
            toolLink: 'https://github.com/your-username/techsave',
            databases: [
                {
                    id: 1,
                    title: 'قاعدة بيانات الثغرات المكتشفة 2026',
                    version: 'v1.0.5',
                    date: '2026-05-04',
                    link: 'https://github.com/user/db1'
                }
            ]
        }));
    }
}

function getDB() {
    initDB();
    return JSON.parse(localStorage.getItem(DB_KEY));
}

function saveDB(data) {
    localStorage.setItem(DB_KEY, JSON.stringify(data));
}

function getToolLink() {
    return getDB().toolLink;
}

function setToolLink(link) {
    const db = getDB();
    db.toolLink = link;
    saveDB(db);
}

function getDatabases() {
    return getDB().databases;
}

function addDatabase(title, version, fileData, fileName) {
    const db = getDB();
    const newDb = {
        id: Date.now(),
        title,
        version,
        date: new Date().toISOString().split('T')[0],
        fileData,
        fileName
    };
    db.databases.unshift(newDb); // Add to beginning
    saveDB(db);
}

function deleteDatabase(id) {
    const db = getDB();
    db.databases = db.databases.filter(d => d.id !== id);
    saveDB(db);
}
