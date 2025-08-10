//get current year
let currentYear = new Date().getFullYear();

//set for target date
let targetDate = new Date(`january 1, ${currentYear+3} 00:00:00`);


    let days = document.getElementById(`days`)
    let hours = document.getElementById(`hours`)
    let minutes = document.getElementById(`minutes`)
    let seconds = document.getElementById(`seconds`)

function update(){
    let currentDate = new Date();
    let diff = targetDate-currentDate; //convert milliseconds
    
    if (diff <= 0) {
        //countdown ends 0 will display
        document.getElementById('days').textContent = 0;
        document.getElementById('hours').textContent = 0;
        document.getElementById('minutes').textContent = 0;
        document.getElementById('seconds').textContent = 0;
        return;
    }
    /*
    1000ms = 1s
    60s = 1m
    60m = 1hr
    24hr = 1day
    */
    let d = Math.floor(diff/1000/60/60/24);
    let h = Math.floor((diff/1000/60/60)%24);
    let m = Math.floor((diff/1000/60)%60);
    let s = Math.floor((diff/1000)%60);

    days.textContent=d<10 ? `0`+d: d;//conditional operator 
    hours.innerHTML=h<10 ? `0`+h: h;
    minutes.textContent=m<10 ? `0`+m: m;
    seconds.textContent=s<10 ? `0`+s: s;
}
//Run every second
setInterval(update,1000);
update()

