let h1 = document.querySelector('h1');
let body = document.body;
let a = new Audio("24.mp3");
let s = new Audio("29.mp3");
let d = new Audio("36.mp3");
let f = new Audio("41.mp3");
let g = new Audio("48.mp3");
let h = new Audio("53.mp3");
let j = new Audio("60.mp3");
let k = new Audio("64.mp3");
let l = new Audio("65.mp3");
let z = new Audio("69.mp3");
let x = new Audio("72.mp3");
let c = new Audio("77.mp3");
let v = new Audio("79.mp3");
let b = new Audio("84.mp3");
let n = new Audio("94.mp3");


body.addEventListener("keydown", function (detl) {
    h1.innerHTML = detl.key;
    if(detl.key ==="a"){
        a.play();
    }
    else if(detl.key ==="s"){
        s.play();
    }
    else if(detl.key ==="d"){
        d.play();
    }
    else if(detl.key ==="f"){
        f.play();
    }
    else if(detl.key ==="g"){
        g.play();
    }
    else if(detl.key ==="h"){
        h.play();
    }
    else if(detl.key ==="j"){
        j.play();
    }
    else if(detl.key ==="k"){
        k.play();
    }
    else if(detl.key ==="l"){
        l.play();
    }
    else if(detl.key ==="j"){
        j.play();
    }
    else if(detl.key ==="z"){
        z.play();
    }
    else if(detl.key ==="x"){
        x.play();
    }
    else if(detl.key ==="c"){
        c.play();
    }
    else if(detl.key ==="v"){
        v.play();
    }
    else if(detl.key ==="b"){
        b.play();
    }
    
})