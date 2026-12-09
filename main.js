let localaudio = document.getElementById('local-audio');
let spotifyaudio = document.getElementById("spotify-wrapper");
let now_playing = document.getElementById("now-playing");
let site_title = document.getElementById("title");
const icon_elem = document.getElementById("icon");
let playbutton = document.getElementById("play-button");
let playlist;
let paused = true;
let index = 0;
let queue = [];
let usedindices = [];
// Load a song given a url or a file location
// TODO: add spotify support? I'm too busy lately though
function loadSong(location) {
  if (location.slice(0, 30) != "https://open.spotify.com/embed") {
    // console.log("This is a local file!");
    // const audio = new Audio(location);
    // audio.play();
    let source = document.getElementById("local-audio-source");
    source.src = location;
    document.getElementById('local-wrapper').hidden = false;
    document.getElementById("spotify-wrapper").hidden = true;
    localaudio.load();
    setplay();
    now_playing.innerText = location.slice(location.lastIndexOf("/")+1);
    site_title.innerText = "Now Playing: " + location.slice(location.lastIndexOf("/")+1);
  }
  else {
    // console.log("Spotify URL");
    document.getElementById("spotify-iframe").src = location;
    document.getElementById('local-wrapper').hidden = true;
    document.getElementById("spotify-wrapper").hidden = false;
    //autoplay implementation
    // window.onSpotifyIframeApiReady = (IFrameAPI) => {
    //   const element = document.getElementById('spotify-iframe');
    //   const options = {
    //     uri: 'spotify:track:TRACK_ID'
    //   };
    //   IFrameAPI.createController(element, options, (EmbedController) => {
    //     EmbedController.play();
    //   });
    // };
    now_playing.innerText = "Spotify Audio";
    site_title.innerText = "Now Playing: Spotify Audio";
  }
}
function scramble() {
  queue = [];
  usedindices = [];
  while (usedindices.length<playlist.length) {
    let addindex = Math.floor(Math.random() * playlist.length);
    if (usedindices.indexOf(addindex) < 0) {
      queue.push(playlist[addindex]);
      usedindices.push(addindex);
    }
  }
}
function loadQueue() {
  const queueElem = document.getElementById("queue");
  queueElem.innerHTML = "";
  queue.forEach((i) => {
    const li = document.createElement("li");
    li.innerText = i.slice(i.lastIndexOf("/") + 1);
    // if (li.innerText == now_playing.innerText) li.style = "color:aquamarine";
    queueElem.appendChild(li);
  })
}
function nextSong() {
  index++; index %= queue.length;
  loadSong(queue[index]);
}
function prevSong() {
  index--;
  if (index < 0) index = queue.length - 1;
  loadSong(queue[index]);
}
function setpause() {
  localaudio.pause();
  paused = true;
}
function setplay() {
  localaudio.play();
  paused = false;
}
function toggle() {
  //add pausing for spotify songs
  if (paused) {
    setplay();
  }
  else {
    setpause();
  }
}
function loop() {
  localaudio.loop = !localaudio.loop;
  document.getElementById("loop-button").innerText = "Loop (L): " + (localaudio.loop ? "ON" : "OFF");
}
localaudio.addEventListener("ended", () => {
  setTimeout(() => { },500)
  nextSong();
});
localaudio.addEventListener("play", () => {
  icon_elem.href = "favicon.png";
  playbutton.innerText = "||";
  paused = false;
});
localaudio.addEventListener("pause", () => {
  icon_elem.href = "favicon_inactive.png";
  playbutton.innerText = "|>";
  paused = true;
});
window.addEventListener("keypress", (evt) => {
  if (evt.key == " ") {
    toggle();
    evt.preventDefault();
  }
  else if (evt.key == "l") {
    loop();
  }
  else if (evt.key == "s"){
    scramble();
  }
  else if (evt.key == "q") {
    prevSong();
  }
  else if (evt.key == "e") {
    nextSong();
  }
  else if (evt.key == "h") {
    toggleElem("hide")
  }
  else if(parseInt(evt.key)) {
    // loadPlaylist(parseInt(evt.key)-1);
    let i = parseInt(evt.key)-1;
    const list_button = document.getElementById("playlist-" + i);
    const ind = active_playlists.indexOf(i);
    if (ind >= 0) {
      active_playlists.splice(ind,1);
      //reset selection
      list_button.className = "text-button";
    }
    else { active_playlists.push(i); list_button.className += " button-selected"}
    loadPlaylists();
  }
});
navigator.mediaSession.setActionHandler("previoustrack", () => {
  prevSong();
 });
navigator.mediaSession.setActionHandler("nexttrack", () => {
  nextSong();
});
//playlist select
function loadPlaylist(ind) {
  document.getElementById("player-menu").hidden = false;
  // document.getElementById("playlist-select").hidden = true;
  document.getElementById("playlist-title").innerText = Playlists[ind].name;
  playlist = Playlists[ind].songlist;
  scramble();
  loadQueue();
  loadSong(queue[0]);
  index = 0;
  setplay();
}
let active_playlists = [];
//experimental multi-list thing
function loadPlaylists() {
  if (active_playlists.length != 0) {
    document.getElementById("player-menu").hidden = false;
    playlist = [];
    for (let i = 0; i < active_playlists.length; i++){
      if (Playlists[active_playlists[i]]) {
        playlist = playlist.concat(Playlists[active_playlists[i]].songlist);
      }
    }
    scramble();
    loadQueue();
    loadSong(queue[0]);
    index = 0;
    setplay();
  }
  else {
    document.getElementById("player-menu").hidden = true;
    document.getElementById("queue").hidden = true;
    setpause();
  }
}
function toggleElem(elem_id) {
  document.getElementById(elem_id).hidden = !document.getElementById(elem_id).hidden;
}
for (let i = 0; i < Playlists.length; i++){
  let newbutton = document.createElement("button");
  newbutton.innerText = (i + 1) + ". " + Playlists[i].name;
  newbutton.addEventListener("click", (evt) => {
    if (active_playlists.indexOf(i) >= 0) {
      active_playlists.splice(active_playlists.indexOf(i), 1);
      //reset selection
      evt.target.className = "text-button";
    }
    else { active_playlists.push(i); evt.target.className += " button-selected"}
    loadPlaylists();
    evt.target.blur();
  });
  newbutton.id = "playlist-" + i;
  newbutton.className = "text-button";
  document.getElementById("playlist-select").appendChild(newbutton);
}
/*
Features to add:
Actual picture icons for buttons
fancy reactivity?
*/
