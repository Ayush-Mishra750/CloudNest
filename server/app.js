import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";


const app = express();
const port = 4000;
export const absolutePath = import.meta.dirname + "/storage/";

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: ["http://localhost:5173"],
  credentials: true,
}));



app.use((err, req, res, next) => {
  res.status(500).json({ message: "Something Went wrong" });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});