const cw1Sound = new Audio('audio/28.mp3');
const dw1Sound = new Audio('audio/29.mp3');
const ew1Sound = new Audio('audio/30.mp3');
const fw1Sound = new Audio('audio/31.mp3');
const gw1Sound = new Audio('audio/32.mp3');
const aw1Sound = new Audio('audio/33.mp3');
const bw1Sound = new Audio('audio/34.mp3');

const cw2Sound = new Audio('audio/35.mp3');
const dw2Sound = new Audio('audio/36.mp3');
const ew2Sound = new Audio('audio/37.mp3');
const fw2Sound = new Audio('audio/38.mp3');
const gw2Sound = new Audio('audio/39.mp3');
const aw2Sound = new Audio('audio/40.mp3');
const bw2Sound = new Audio('audio/41.mp3');

const cw3Sound = new Audio('audio/42.mp3');
const dw3Sound = new Audio('audio/43.mp3');
const ew3Sound = new Audio('audio/44.mp3');
const fw3Sound = new Audio('audio/45.mp3');
const gw3Sound = new Audio('audio/46.mp3');
const aw3Sound = new Audio('audio/47.mp3');
const bw3Sound = new Audio('audio/48.mp3');

const cb1Sound = new Audio('audio/49.mp3');
const db1Sound = new Audio('audio/50.mp3');
const fb1Sound = new Audio('audio/51.mp3');
const gb1Sound = new Audio('audio/52.mp3');
const ab1Sound = new Audio('audio/53.mp3');

const cb2Sound = new Audio('audio/54.mp3');
const db2Sound = new Audio('audio/55.mp3');
const fb2Sound = new Audio('audio/56.mp3');
const gb2Sound = new Audio('audio/57.mp3');
const ab2Sound = new Audio('audio/58.mp3');

const cb3Sound = new Audio('audio/59.mp3');
const db3Sound = new Audio('audio/60.mp3');
const fb3Sound = new Audio('audio/61.mp3');
const gb3Sound = new Audio('audio/62.mp3');
const ab3Sound = new Audio('audio/63.mp3');

function play(sound){
    sound.currentTime = 0;
    sound.play();
}

cw1.onclick = () => play(cw1Sound);
dw1.onclick = () => play(dw1Sound);
ew1.onclick = () => play(ew1Sound);
fw1.onclick = () => play(fw1Sound);
gw1.onclick = () => play(gw1Sound);
aw1.onclick = () => play(aw1Sound);
bw1.onclick = () => play(bw1Sound);

cw2.onclick = () => play(cw2Sound);
dw2.onclick = () => play(dw2Sound);
ew2.onclick = () => play(ew2Sound);
fw2.onclick = () => play(fw2Sound);
gw2.onclick = () => play(gw2Sound);
aw2.onclick = () => play(aw2Sound);
bw2.onclick = () => play(bw2Sound);

cw3.onclick = () => play(cw3Sound);
dw3.onclick = () => play(dw3Sound);
ew3.onclick = () => play(ew3Sound);
fw3.onclick = () => play(fw3Sound);
gw3.onclick = () => play(gw3Sound);
aw3.onclick = () => play(aw3Sound);
bw3.onclick = () => play(bw3Sound);

cb1.onclick = () => play(cb1Sound);
db1.onclick = () => play(db1Sound);
fb1.onclick = () => play(fb1Sound);
gb1.onclick = () => play(gb1Sound);
ab1.onclick = () => play(ab1Sound);

cb2.onclick = () => play(cb2Sound);
db2.onclick = () => play(db2Sound);
fb2.onclick = () => play(fb2Sound);
gb2.onclick = () => play(gb2Sound);
ab2.onclick = () => play(ab2Sound);

cb3.onclick = () => play(cb3Sound);
db3.onclick = () => play(db3Sound);
fb3.onclick = () => play(fb3Sound);
gb3.onclick = () => play(gb3Sound);
ab3.onclick = () => play(ab3Sound);

document.addEventListener('keydown', (e) => {
    switch(e.key.toLowerCase()){
        case 'a': play(cw1Sound); break;
        case 's': play(dw1Sound); break;
        case 'd': play(ew1Sound); break;
        case 'f': play(fw1Sound); break;
        case 'g': play(gw1Sound); break;
        case 'h': play(aw1Sound); break;
        case 'j': play(bw1Sound); break;

        case 'k': play(cw2Sound); break;
        case 'l': play(dw2Sound); break;
        case ';': play(ew2Sound); break;

        case 'w': play(cb1Sound); break;
        case 'e': play(db1Sound); break;
        case 't': play(fb1Sound); break;
        case 'y': play(gb1Sound); break;
        case 'u': play(ab1Sound); break;
    }
});
