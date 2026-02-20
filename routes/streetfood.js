import express from "express";
import * as path from "path";
import {street} from "../data/data.js";

const streetRouter = express.Router();
const __dirname = path.resolve();

streetRouter.get("/", (req,res)=>{
   res.render(path.join(__dirname, "/views/pages/category.ejs"), 
    {
      mainClassName:"category",
      headTitle: "Street food page",
      headerTitle: "Welcome to Chinese street food ",
      subTitle:"Seeking Flavors · Passing on Traditions · Memories on the Tip of the Tongue",
      streetObject: street,
      pageType: "streetfood",
      currentPath:"/streetfood"
    })
});

streetRouter.get("/:name", (req,res)=>{
  const foodName = req.params.name;
  const food = street.snack.find(f=>f.name === foodName);
   res.render(path.join(__dirname, "/views/pages/subpage.ejs"), {
      mainClassName:"category",
      headTitle: "classification of snack",
      headerTitle: foodName,
      subTitle: "Seeking Flavors · Passing on Traditions · Memories on the Tip of the Tongue",
      streetObject: street,
      foodName: foodName,
      food:food,
      currentPath:"/streetfood"
   })
});

export default streetRouter;