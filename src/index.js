const express = require("express");

console.log("INDEX.JS BERHASIL DIMUAT");

const fs = require("fs");
const generateIntro = require("./canvas");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Server TOWA Intro Aktif!");
});

app.post("/intro", async (req, res) => {

    console.log("========== DATA MASUK ==========");

  try {

    const image = await generateIntro(req.body);

    fs.writeFileSync("./output/intro.png", image);

    res.json({
        success: true,
        message: "Intro berhasil dibuat!"
    });

} catch (err) {

    console.error(err);

    res.status(500).json({
        success: false,
        error: err.message
    });

}

});

app.listen(3000, () => {
    console.log("Server berjalan di http://localhost:3000");
});