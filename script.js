
const displayArea = document.getElementById('displayArea');
const stopBtn = document.getElementById('stopBtn');
const playBtn = document.getElementById('playBtn');
const refreshBtn = document.getElementById('refreshBtn');


let [hours, minutes, seconds] = [0,0,0];
let timer = null;

function stopWatch(){
    seconds++;
    if (seconds == 60){
        seconds = 0;
        minutes++;

        if (minutes == 60){
            minutes = 0;
            hours++;
        }
    }
        let h = hours < 10 ? "0" + hours:hours;
        let m = minutes < 10 ? "0" + minutes:minutes;
        let s = seconds < 10 ? "0" + seconds:seconds;

        displayArea.innerHTML = h + ":" + m + ":" + s;
}

function startWatch(){
    if (timer !== null){
        clearInterval(timer); 
    }
    timer = setInterval(stopWatch, 1000);
}

playBtn.addEventListener('click', () =>{
    startWatch();
});

function pauseWatch(){
    clearInterval(timer);
}

stopBtn.addEventListener('click', ()=>{
    pauseWatch();
});

function reset(){
    clearInterval(timer);
    [hours, minutes, seconds] = [0,0,0];
    displayArea.innerHTML = "00:00:00";
}

refreshBtn.addEventListener('click', ()=>{
    reset();
});