const mapImg = document.getElementById("map");
const cartes = [
  { src: "./img/map.jpg", alt: "map JDR" },
  { src: "./img/Ville01.png", alt: "map JDR - région 2" },
  { src: "./img/17we6yr8im0e1.png", alt: "map JDR - région 3" }
];
let indexCarte = 0;

if (mapImg) {
  mapImg.addEventListener("click", () => {
    indexCarte = (indexCarte + 1) % cartes.length;
    mapImg.src = cartes[indexCarte].src;
    mapImg.alt = cartes[indexCarte].alt;
  });
}