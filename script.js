

const loader = document.querySelector('.loader img')
let value =0

const visibleloader = document.querySelector('.loader')

function loading(){
         const timer = setInterval(()=>{
         value = value + 100
         loader.style.transform=`rotate(${value}deg)`
         loader.style.transition= '0.5s'
},100)
setTimeout(() => {
         clearInterval(timer)  
         visibleloader.style='visibility: hidden; opacity: 0; transition: 0.5s'
}, 2000);
}

loading()

const button = document.querySelectorAll('.btndrop');
const buttonlenght = button.length;
const viewer = document.querySelector('.viewer_default')

const activebtn = document.querySelector('.btn1')

activebtn.style='background: #000; color: #fff; height: 140px;'
const activebtnp= activebtn.querySelector('p')
const activebtitle= activebtn.querySelector('h2')
activebtitle.style='color: #fff'

activebtnp.style='color: #fff'

button.forEach(btn => {
  btn.addEventListener('click', (e) => {

    // Réinitialiser tous les boutons
    for (let i = 0; i < buttonlenght; i++) {
      button[i].style= 'background: rgb(247, 247, 247); border: 1px solid rgb(238, 238, 238);';
      const title2= button[i].querySelector("h2")
      title2.style='color: #000'
    }

    // Activer uniquement le bouton cliqué
    e.target.style= 'background: #000; color: #fff; height: 140px;';
    const lead = btn.querySelector('.lead')
    const title = btn.querySelector('h2')
    if(lead && title){
      btn.style= 'background: #000; color: #fff; height: 140px;';
      lead.style='color: #fff'
      title.style='color: #fff;'
    } 

  });
});


      button[0].onclick=()=>{viewer.style='background-image: url("OneShort/Backdrop-Mockup-Récupéré.jpg")'}
      button[1].onclick=()=>{viewer.style.backgroundImage='url("OneShort/DPH.png")'}
      button[2].onclick=()=>{viewer.style='background-image: url("OneShort/BURKEY DANCE PARTY Z.png")'}
      button[3].onclick=()=>{viewer.style='background-image: url("OneShort/MASK-COMMIG-SOON.jpg")'}

const header = document.querySelector('header')
const topper= document.querySelector('.toppers')

  window.addEventListener('scroll', ()=>{
  if(window.scrollY>=1800){
    header.style='transform: translateY(-200px); transition: 0.5s;'
    topper.style='transform: translateY(0); transition:0.5s; visibility:visible;'
  }else {
    header.style='transform: translateY(0px); transition: 0.5s; transform: translateX(-50%)';
    topper.style='transform: translateY(100px); transition:0.5s; visibility:hidden;'
  }
})

const firsttransform = document.querySelectorAll('.firsttransform');
const secondtransfrom = document.querySelectorAll('.secondtransform')
const card = document.querySelectorAll('.work_card')

window.addEventListener('scroll', () => {

  firsttransform.forEach(first => {
    if (window.scrollY >= 1500) {
      first.classList.add('change');
    } else {
      first.classList.remove('change');
    }
  });

  secondtransfrom.forEach(second=>{
    if(window.scrollY>1800){
      second.classList.add('change2')
    }else second.classList.remove('change2')
  })


});

card.forEach(carte=>{
  carte.addEventListener('click', ()=>{
    window.location.href="https://drive.google.com/drive/folders/1XtnN7EsGvjvEBW_pvLiQvYZO6sd1hiyr?usp=sharing"
  })
})