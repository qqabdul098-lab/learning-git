import express from "express";

const app = express();

app.get("/", (req, res) => {
  console.log(req.headers);
  res.send("Hello");
});

app.post("/", (req, res) => {
  req.on("data", (data) => {
    console.log(data.toString())
  })
  
  req.on("end", () => {
    res.end("message goted.")
  })
})

app.listen(4000, () => {
  console.log("Server running at http://localhost:4000");
});
