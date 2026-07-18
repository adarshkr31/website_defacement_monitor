import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send(`
    <h1>Welcome</h1>
    <p>This is my website.</p>
  `);
});

app.listen(4000, () => {
  console.log("Test website running on http://localhost:4000");
});