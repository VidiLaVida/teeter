const express = require("express");
const app = express();

app.get("/", (req, res) => {
  const size = Math.floor(Math.random() * 30) + 1;
  res.send(`Your PP size is: ${size} inches today.`);
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});