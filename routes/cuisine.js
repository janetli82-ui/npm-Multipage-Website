import express from "express";
import * as path from "path";
import {cuisine} from "../data/data.js";

const cuisineRouter = express.Router();
const __dirname = path.resolve();

cuisineRouter.get("/", (req,res)=>{
   res.render(path.join(__dirname, "/views/pages/category.ejs"), 
    {
      mainClassName:"category",
      headTitle: "Cuisine page",
      headerTitle: "Welcome to Chinese cuisine ",
      subTitle:"Seeking Flavors · Passing on Traditions · Memories on the Tip of the Tongue",
      cuisineArray: cuisine,
      pageType: "cuisine",
      currentPath:"/cuisine",
    })
});

cuisineRouter.get("/:type/:name", (req,res)=>{
  const { type, name } = req.params;
  const category = cuisine.find(c => c.type === type);
  if (!category) {
      return res.status(404).send("Category not found!");
   }

  const dish = category.dishes.find(d => d.name === name);
 
  if (!dish) {
    return res.status(404).send("Dish not found!");
  }
  
  res.render(path.join(__dirname, "/views/pages/subpage.ejs"), {
      mainClassName:"category",
      headTitle: "classification of cuisine",
      headerTitle: dish.name,
      subTitle: "Seeking Flavors · Passing on Traditions · Memories on the Tip of the Tongue",
      cuisineArray: cuisine,
      dishName: dish,
      cuisineType:type,
      currentPath:"/cuisine",
   });
});

cuisineRouter.get("/:type", (req,res)=>{
  const type = req.params.type;
  const category = cuisine.find(c => c.type === type);
  if (!category) {
      return res.status(404).send("Category not found");
   }

  res.render(path.join(__dirname, "/views/pages/category.ejs"), {
      mainClassName:"category",
      headTitle: "Cuisine page",
      headerTitle: `Welcome to ${category.type}`,
      subTitle:"Seeking Flavors · Passing on Traditions · Memories on the Tip of the Tongue",
      cuisineTypeArray: [category],
      cuisineArray:cuisine,
      pageType: "list",
      currentPath:"/cuisine",
      cuisineType:type,
   });
});

export default cuisineRouter;