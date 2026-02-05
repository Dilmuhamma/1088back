const express = require("express");
const cors = require("cors")

const app = express()

app.use(express.json())
app.use(cors("http://localhost:5173/"))
const users = [
  {
    username: "ali_01",
    age: 20,
    email: "ali01@gmail.com",
    img: "https://i.pravatar.cc/150?img=1"
  },
  {
    username: "umar_02",
    age: 22,
    email: "umar02@gmail.com",
    img: "https://i.pravatar.cc/150?img=2"
  },
  {
    username: "hasan_03",
    age: 19,
    email: "hasan03@gmail.com",
    img: "https://i.pravatar.cc/150?img=3"
  },
  {
    username: "husayn_04",
    age: 24,
    email: "husayn04@gmail.com",
    img: "https://i.pravatar.cc/150?img=4"
  },
  {
    username: "abdulloh_05",
    age: 21,
    email: "abdulloh05@gmail.com",
    img: "https://i.pravatar.cc/150?img=5"
  },
  {
    username: "yusuf_06",
    age: 23,
    email: "yusuf06@gmail.com",
    img: "https://i.pravatar.cc/150?img=6"
  },
  {
    username: "ibrohim_07",
    age: 18,
    email: "ibrohim07@gmail.com",
    img: "https://i.pravatar.cc/150?img=7"
  },
  {
    username: "muhammad_08",
    age: 26,
    email: "muhammad08@gmail.com",
    img: "https://i.pravatar.cc/150?img=8"
  },
  {
    username: "sulaymon_09",
    age: 25,
    email: "sulaymon09@gmail.com",
    img: "https://i.pravatar.cc/150?img=9"
  },
  {
    username: "ismail_10",
    age: 27,
    email: "ismail10@gmail.com",
    img: "https://i.pravatar.cc/150?img=10"
  }
];

app.get("/users", (req, res) => {
    res.json({message: "Barcha userlar ", users})
})

app.get("/", (req, res) => {
    res.json({message: "Server ishladi!"})
})

app.listen(8000, () => {
    console.log(`Server running on http://localhost:${8000}`)
})