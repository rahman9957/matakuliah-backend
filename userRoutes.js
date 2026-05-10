const express = require("express");
const fs = require("fs");
const router = express.Router();

const filePath = "./data/users.json";

const getUsers = () => {
  const data = fs.readFileSync(filePath);
  return JSON.parse(data);
};

const saveUsers = (users) => {
  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
};

router.get("/", (req, res) => {
  res.json(getUsers());
});

router.get("/:nim", (req, res) => {
  const users = getUsers();
  const user = users.find(u => u.nim == req.params.nim);

  if (!user) return res.status(404).json({ message: "User tidak ditemukan" });

  res.json(user);
});

router.post("/", (req, res) => {
  const users = getUsers();
  const { nim, name, email, age, keahlian } = req.body;

  if (users.find(u => u.nim == nim))
    return res.status(400).json({ message: "NIM sudah ada" });

  if (users.find(u => u.email == email))
    return res.status(400).json({ message: "Email sudah ada" });

  const newUser = { nim, name, email, age, keahlian };
  users.push(newUser);

  saveUsers(users);
  res.status(201).json(newUser);
});

router.put("/:nim", (req, res) => {
  let users = getUsers();
  const index = users.findIndex(u => u.nim == req.params.nim);

  if (index === -1)
    return res.status(404).json({ message: "User tidak ditemukan" });

  users[index] = { ...users[index], ...req.body };

  saveUsers(users);
  res.json(users[index]);
});

router.delete("/:nim", (req, res) => {
  let users = getUsers();
  const filtered = users.filter(u => u.nim != req.params.nim);

  if (filtered.length === users.length)
    return res.status(404).json({ message: "User tidak ditemukan" });

  saveUsers(filtered);
  res.json({ message: "User dihapus" });
});

module.exports = router;