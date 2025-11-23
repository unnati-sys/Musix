console.log("Welcome to Musix");

// Initialize the Variables
let songIndex = 0;
let audioElement = new Audio('songs/0.mp3');
let masterPlay= document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let masterSongName = document.getElementById('masterSongName');
let gif = document.getElementById('gif');
let songItems = Array.from(document.getElementsByClassName('songItem'));

let songs = [
    {songName:"Tera woh pyar",filePath:"songs/0.mp3",coverPath:"tere woh pyar.jpeg"},
    {songName:"Ranjha", filePath:"songs/1.mp3",coverPath:"cover/Ranjha.webp"},
    {songName:"Koi Naa", filePath:"songs/2.mp3",coverPath:"cover/koi naa.jpeg"},
    {songName:"Fakira", filePath:"songs/3.mp3",coverPath:"cover/Fakira.webp"}
]

songItems.forEach
((element,i)=>{
    
    element.getElementsByTagName("img")[0].src= songs[i].coverPath;
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
})



// audioElement.play();
// Handle play/pause click 
masterPlay.addEventListener('click',()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.remove( 'bi-play-circle');
        masterPlay.classList.add( 'bi-pause-circle');
        gif.style.opacity = 1;
    }
    else{
        audioElement.pause();
         masterPlay.classList.remove( 'bi-pause-circle');
        masterPlay.classList.add( 'bi-play-circle');
         gif.style.opacity = 0;
    }
    }
)
// Listen to Events
audioElement.addEventListener('timeupdate', ()=>{
    
//Update Seekbar
progress = parseInt((audioElement.currentTime/audioElement.duration)*100);

myProgressBar.value = progress;
})

myProgressBar.addEventListener('change',()=>{
    audioElement.currentTime = myProgressBar.value * audioElement.duration/100;
})

const makeAllPlays =()=>{
    
  Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
     element.classList.remove('bi-pause-circle');
      element.classList.add('bi-play-circle');
})
}

Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{

    element.addEventListener('click',(e)=> {
        console.log(e.target);
        makeAllPlays();
         
       songIndex = parseInt(e.target.id);
        e.target.classList.remove('bi-play-circle');
        e.target.classList.add('bi-pause-circle');
         audioElement.src = `songs/${songIndex}.mp3`; 
          masterSongName.innerText = songs[songIndex].songName;
         audioElement.currentTime = 0;
        audioElement.play();
         gif.style.opacity = 1;
        masterPlay.classList.remove( 'bi-play-circle');
        masterPlay.classList.add( 'bi-pause-circle');
    })
})

document.getElementById('next').addEventListener('click',()=>{
    if(songIndex>=3){
        songIndex = 0
    }
    else{
songIndex +=1;
}
     audioElement.src = `songs/${songIndex}.mp3`; 
      masterSongName.innerText = songs[songIndex].songName;
         audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.classList.remove( 'bi-play-circle');
        masterPlay.classList.add( 'bi-pause-circle');
    
})

document.getElementById('previous').addEventListener('click',()=>{
    if(songIndex< 0){
        songIndex = 3
    }
    else{
songIndex -=1;
}
     audioElement.src = `songs/${songIndex}.mp3`; 
     masterSongName.innerText = songs[songIndex].songName;
         audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.classList.remove( 'bi-play-circle');
        masterPlay.classList.add( 'bi-pause-circle');
    
})
