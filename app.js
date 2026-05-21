//require dependencies
const express = require("express");
const morgan = require("morgan");
const mongoose = require("mongoose");
const blogRouters = require("./routes/blogRoutes");
const socketIo = require("socket.io");

//express app
const app = express();

//connect to mongodb
const dbURI =
  "mongodb+srv://kaizen:6767@nodedb.sm9tx1b.mongodb.net/nodeDB?appName=nodeDB";
mongoose.connect(dbURI);

const server = app.listen(3000, () => {
  console.log("listening to request on port 3000");
});

//register view engine
app.set("view engine", "ejs");

// middleware & static files

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.use(morgan("dev"));

// main page route
app.get("/", (req, res) => {
  res.redirect("/blogs");
});

// about page route
app.get("/about", (req, res) => {
  res.render("about", { title: "  About" });
});

//redirects
app.get("/about-kaizen", (req, res) => {
  res.redirect("/about");
});

//Socket setup
const io = socketIo(server);
app.set("io", io);

io.on("connection", (socket) => {
  console.log("made socket connection", socket.id);
});

// blog routes
app.use("/blogs", blogRouters);

//404 page
app.use((req, res) => {
  res.status(404).render("404", { title: "404" });
});
