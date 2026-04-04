import express from 'express';
const planets = (await import('npm-solarsystem')).default;

const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));

//routes
//root route
app.get('/', async (req, res) => {
   let randomImageResponse = await fetch('https://pixabay.com/api/?key=20426927-497d14db9c234faf7d0df8317&per_page=50&orientation=horizontal&q=solar%20system');
   let randomImageData = await randomImageResponse.json();

   let index = Math.floor(Math.random() * randomImageData.hits.length);
   let randomImageUrl = randomImageData.hits[index].largeImageURL;

   res.render('home.ejs', {image: randomImageUrl});
});

app.get('/planetInfo', (req, res) => {
   let planet = req.query.planet;
   let planetInfo = planets[`get${planet}`]();
   res.render('planet.ejs', {planetInfo, planet})
});

app.get('/asteroids', (req, res) => {
   let astroidInfo = planets.getAsteroids();
   res.render('astroid.ejs', {astroidInfo})
});

app.get('/comets', (req, res) => {
   let cometInfo = planets.getComets();
   res.render('comet.ejs', {cometInfo})
});
// app.get('/mercury', (req, res) => {
//    let mercuryInfo = planets.getMercury();
//    console.log(mercuryInfo);
//    res.render('mercury.ejs', {mercuryInfo})
// });
app.get('/nasaPod', async(req, res) => {
   let nasa = await fetch(`https://api.nasa.gov/planetary/apod?api_key=9mUzIkhlZCZaOoMfspg7jMmwZCZ4LiRHtkgkambD&date=2026-03-21`)
   let nasaImageData = await nasa.json()
   let nasaImageUrl = nasaImageData.url;
   res.render('nasa.ejs', {pic: nasaImageUrl});
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`server started on port ${PORT}`);
});