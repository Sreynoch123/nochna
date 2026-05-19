const hero = document.getElementById("hero");
const images = [
  "https://i.pinimg.com/1200x/21/3b/ab/213bab5d7c66fbe5b5a80338131267dd.jpg",
  "https://i.pinimg.com/1200x/90/86/e9/9086e97d1e5188631cad7ac68c58e84c.jpg",
  "https://i.pinimg.com/1200x/8a/a3/06/8aa306fdefe5997311ba3b5191acc59b.jpg",
];
let currentIndex=0;
function changeBackground() {
    currentIndex=(currentIndex+1)%images.length;
    hero.style.backgroundImage=`url('${images[currentIndex]}')`;
}
//change image 5 seconds in picture
setInterval(changeBackground,5000);

hero.style.backgroundImage=`url('${images[0]}')`;
