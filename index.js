let scoreHome = 0
let scoreGuest = 0 
function increase(team, value) {
    if (team === 'home') {
         scoreHome += value; document.getElementById("scoreHome").innerText = scoreHome 
        } 
    else {
        scoreGuest += value; document.getElementById("scoreGuest").innerText = scoreGuest 
        }
    leaderGlowUp() 
    }
    
function leaderGlowUp() {
    const homeEl = document.getElementById("homeName");
    const guestEl = document.getElementById("guestName");
    
    homeEl.classList.remove("glowup");
    guestEl.classList.remove("glowup");

    if (scoreHome > scoreGuest) {
        homeEl.classList.add("glowup");
    } else if (scoreGuest > scoreHome) {
        guestEl.classList.add("glowup");
    }
    
}
