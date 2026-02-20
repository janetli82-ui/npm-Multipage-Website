import express from "express";
import * as path from "path";
import "dotenv/config";
import cuisineRouter from "./routes/cuisine.js";
import streetRouter from "./routes/streetfood.js";

const app = express();
const port = process.env.PORT;
app.set("view engine", "ejs");
app.use(express.static("public"));
const __dirname = path.resolve();

app.get("/", (req, res) => {
   res.render(path.join(__dirname, "views/pages/index.ejs"),
   {  
      mainClassName:"main",
      headTitle: "Homepage",
      headerTitle: "Welcome to A Bite Of China",
      subTitle:"Seeking Flavors · Passing on Traditions · Memories on the Tip of the Tongue",
      currentPath:"/"
   })
});

app.use("/cuisine", cuisineRouter);
app.use("/streetfood", streetRouter);

app.listen(port, () => {
   console.log(`Server runs on ${port}`);
});