import { port } from "./config/config";
import { zodMiddleware } from "./middlewares/zod.middleware";
import noteRoute from "./routes/note.route";
import express from "express";

const app = express();

app.use(express.json());

// routes
app.use("/notes", noteRoute);

app.use(zodMiddleware);

app.listen(port, () => {
  console.log("listening on port: ", port);
});
