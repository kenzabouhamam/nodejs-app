const express = require('express');
const path    = require('path');

const app  = express();
const PORT = 3000;

// Middleware — fichiers statiques (CSS, JS)
app.use(express.static(path.join(__dirname, 'public')));

// Middleware — parser les données du formulaire
app.use(express.urlencoded({ extended: true }));

// ── Routes ──────────────────────────────────────

// Home
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// About
app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'about.html'));
});

// Contact (GET)
app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});

// Contact (POST) — traitement du formulaire
app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;
  console.log(`📩 Nouveau message de ${name} (${email}) : ${message}`);
  res.sendFile(path.join(__dirname, 'views', 'success.html'));
});

// 404
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});

// ── Démarrage ────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
});
