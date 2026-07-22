const { createCanvas, loadImage, GlobalFonts } = require("@napi-rs/canvas");
const path = require("path");

// Register Font
GlobalFonts.registerFromPath(
    path.join(__dirname, "../assets/fonts/Poppins-Regular.ttf"),
    "Poppins"
);

GlobalFonts.registerFromPath(
    path.join(__dirname, "../assets/fonts/Poppins-Bold.ttf"),
    "Poppins Bold"
);

async function generateIntro(data) {

    const canvas = createCanvas(1280, 720);
    const ctx = canvas.getContext("2d");

    // Background
    const background = await loadImage(
        path.join(__dirname, "../assets/background.jpg")
    );

    ctx.drawImage(background, 0, 0, canvas.width, canvas.height);

    // Overlay gelap agar teks mudah dibaca
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.fillRect(0,0,canvas.width,canvas.height);
ctx.strokeStyle = "#FFC43A";
ctx.lineWidth=6;

ctx.strokeRect(
    20,
    20,
    canvas.width-40,
    canvas.height-40
);
    // Logo
    const logo = await loadImage(
        path.join(__dirname, "../assets/logo.png")
    );

    ctx.drawImage(logo, 50, 40, 110, 110);

    // Kotak avatar
ctx.beginPath();
ctx.arc(120, 330, 85, 0, Math.PI * 2);
ctx.closePath();
ctx.shadowColor="#000";
ctx.shadowBlur=20;
ctx.shadowOffsetX=0;
ctx.shadowOffsetY=4;
ctx.fillStyle = "#ffffff";
ctx.fill();

ctx.lineWidth = 6;
ctx.strokeStyle = "#FFC43A";
ctx.stroke();

ctx.fillStyle = "rgba(15,15,15,0.60)";
ctx.roundRect(220,170,980,470,25);
ctx.fill();

    // Judul
    ctx.fillStyle="#ffffff";
    ctx.font="bold 52px Poppins Bold";
    ctx.fillText("TOWA SERVER",250,80);

    ctx.font="28px Poppins";
    ctx.fillText("Tongkrongan Warga Asbun",250,125);

    // Garis
    ctx.strokeStyle="#FFC43A";
    ctx.lineWidth=4;
    ctx.beginPath();
    ctx.moveTo(250,145);
    ctx.lineTo(1180,145);
    ctx.stroke();

    // Nama
    ctx.font="40px Poppins Bold";
    ctx.fillText(data.nama,260,220);

    // Informasi
    ctx.font="28px Poppins";

    ctx.fillText(`Umur : ${data.umur}`,260,280);
    ctx.fillText(`Asal : ${data.asal}`,260,330);
    ctx.fillText(`Game : ${data.game}`,260,380);
    ctx.fillText(`Musik : ${data.musik}`,260,430);
    ctx.fillText(`Hobi : ${data.hobi}`,260,480);
    ctx.fillText(`Kesibukan : ${data.kesibukan}`,260,530);
    ctx.fillText(`Fun Fact : ${data.funfact}`,260,580);

    const buffer = await canvas.encode("png");

console.log("Buffer berhasil dibuat:", buffer.length);

return buffer;

}

module.exports = generateIntro;