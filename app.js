const express = require('express');
const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');


let bitkiler = [
    { id: 1, isim: "Salon Yaprağı", tur: "Deve Tabanı", su: "Haftada 1" },
    { id: 2, isim: "Mutfak Çiçeği", tur: "Aloe Vera", su: "15 günde 1" }
];


app.get('/', (req, res) => { res.render('giris'); });


app.get('/anasayfa', (req, res) => { res.render('anasayfa'); });


app.get('/liste', (req, res) => { res.render('liste', { bitkiler: bitkiler }); });


app.get('/ekle', (req, res) => { res.render('ekle'); });
app.post('/ekle', (req, res) => {
    const yeniBitki = {
        id: Date.now(),
        isim: req.body.isim,
        tur: req.body.tur,
        su: req.body.su
    };
    bitkiler.push(yeniBitki);
    res.redirect('/liste');
});


app.get('/duzenle/:id', (req, res) => {
    const bitki = bitkiler.find(b => b.id == req.params.id);
    res.render('duzenle', { bitki: bitki });
});
app.post('/guncelle/:id', (req, res) => {
    const id = req.params.id;
    const index = bitkiler.findIndex(b => b.id == id);
    bitkiler[index] = { id: id, isim: req.body.isim, tur: req.body.tur, su: req.body.su };
    res.redirect('/liste');
});


app.get('/sil/:id', (req, res) => {
    bitkiler = bitkiler.filter(b => b.id != req.params.id);
    res.redirect('/liste');
});


app.get('/rehber', (req, res) => { res.render('rehber'); });

app.listen(port, () => {
    console.log(`Uygulama http://localhost:${port} adresinde çalışıyor.`);
});