const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();

const PORT = 3000;

pool.query("SELECT * FROM users", (err, result) => {
  if (err) {
    console.log(err);
  } else {
    console.log(result.rows);
  }
});

app.use(cors());
app.use(express.json());

app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    console.log(username);
    console.log(password);

    const result = await pool.query(
      "SELECT * FROM users WHERE username = $1 AND password = $2",
      [username, password],
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ message: "Username atau password salah" });
    }

    res.json({
      message: "Login berhasil",
      user: result.rows[0],
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "Server ini error" });
  }
});

app.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;

    const checkUser = await pool.query(
      "SELECT * FROM users WHERE username = $1",
      [username],
    );

    console.log(checkUser.rows);
    if (checkUser.rows.length > 0) {
      return res.status(400).json({
        message: "username sudah digunakan",
      });
    }

    console.log(username);
    console.log(password);

    await pool.query("INSERT INTO users(username, password) VALUES($1, $2)", [
      username,
      password,
    ]);

    res.json({
      message: "Register berhasil",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "Server ini error" });
  }
});

app.get("/product", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM product");
    res.json(result.rows);
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "Server ini error" });
  }
});

app.get("/product/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM product WHERE id=$1", [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Produk tidak ditemukan" });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "Server ini eror" });
  }
});

app.post("/product", async (req, res) => {
  try {
    const { nama, harga, stok } = req.body;
    if (!nama) {
      return res.status(400).json({ message: "Nama wajib di isi" });
    }
    if (harga === "" || harga === undefined) {
      return res.status(400).json({ message: "Harga wajib diisi" });
    }
    if (harga <= 0) {
      return res.status(400).json({ message: "Harga harus lebih dari 0" });
    }
    if (stok === "" || stok === undefined) {
      return res.status(400).json({ message: "Stok wajib diisi" });
    }
    if (stok < 0) {
      return res.status(400).json({ message: "Stok tidak boleh negatif" });
    }
    await pool.query(
      "INSERT INTO product(nama, harga, stok) VALUES($1, $2, $3)",
      [nama, harga, stok],
    );
    res.json({
      message: "Produk berhasil ditambahkan",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "Server ini error" });
  }
});

app.put("/product/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nama, harga, stok } = req.body;
    const result = await pool.query("SELECT * FROM product WHERE id = $1", [
      id,
    ]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Produk tidak ditemukan" });
    }
    if (!nama) {
      return res.status(400).json({ message: "Nama tidak boleh kosong" });
    }
    if (harga === "" || harga === undefined) {
      return res.status(400).json({ message: "Harga wajib diisi" });
    }
    if (harga <= 0) {
      return res.status(400).json({ message: "Harga harus lebih dari 0" });
    }
    if (stok === "" || stok === undefined) {
      return res.status(400).json({ message: "Stok wajib diisi" });
    }
    if (stok < 0) {
      return res.status(400).json({ message: "Stok tidak boleh negatif" });
    }

    await pool.query(
      "UPDATE product SET nama = $1, harga = $2, stok = $3 WHERE id = $4",
      [nama, harga, stok, id],
    );
    res.json({
      message: "Produk berhasil diubah",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "Server ini eror" });
  }
});

app.delete("/product/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM product WHERE id = $1", [
      id,
    ]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Produk tidak ditemukan" });
    }
    await pool.query("DELETE FROM product WHERE id = $1", [id]);
    res.status(200).json({ message: "Produk berhasil dihapus" });
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "Server ini error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
