window.onload = () => {
    let isX = true;
    let isWinner = false;

const c4s = [...document.querySelectorAll('.c4')];
console.log({c4s});

const c4Headers = [...document.querySelectorAll('.c4-header')];
console.log({c4Headers});

const button = document.querySelector('button');
const divMessage = document.getElementById('message');

button.onclick = () => {
    c4s.forEach((e,i) => {
        e.innerText = i;
        e.classList.remove("x");
        e.classList.remove("o");
        
    });
    divMessage.innerText = "";
    isWinner = false;
};
  function WinCheck($a, $b, $c, $d) {
    let isWinner = false;

    const WiningCombo = c4s[$a].innerText + c4s[$b].innerText + c4s[$c].innerText + c4s[$d].innerText;

    if (WiningCombo === "XXXX" || WiningCombo === "OOOO") {
        isWinner = true;
    }
    return isWinner;
  }


function nexMove($e) {
    if (isWinner) {
        divMessage.innerText = "You are a  big Cheater!";
        return;
    }
    console.log({date: new Date(), $e: $e.srcElement});
    let columnSelected = $e.srcElement.dataset.column;
    const query = `.c4[data-column="${columnSelected}"]`;
    let columnSelection = [...document.querySelectorAll(query)];
    let slot = columnSelection.findLast(e => e.innerText != "X" && e.innerText != "O");



if (isX) {
     slot.innerText = "X"
     slot.classList.add("x");
}
else{
    slot.innerText = "O"
    slot.classList.add("o");
}
    isX = !isX;
    
     //  { positions: [0, 1, 2, 3] },

     const found = $wc.find((el) => {
        const [a, b, c, d] = el.positions;
       const status = WinCheck(a, b, c, d);
       return status;
     });

     if (found) {
         divMessage.innerText = "We have a winner!";
         isWinner = true;
     }
    
     console.log(found);
    
}


c4Headers.forEach((e,i) => {
    e.dataset.column = i;
    e.onclick = nexMove;

});

c4s.forEach((e,i,a) => {
    e.innerHTML = i;
    e.dataset.column = i % 7;
    e.dataset.index = i;
});
};