const express = require('express');
const app = express();
const PORT = 8080; // Requirement: Listen on port 8080 [cite: 23, 40]

app.get('/', (req, res) => {
  res.send('Hello from Node server! Created by Amaan 23UG1-0151.'); 
});

app.get('/health', (req, res) => { // Good practice for health checks [cite: 56]
  res.status(200).send('OK');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
