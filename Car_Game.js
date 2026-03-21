
const canvas=document.getElementById('canvas');
const track=canvas.getContext('2d');
let carx=250,carw=100,carh=140,cary=320;
let r1=115,r2=250,r3=385;  //  135
const LEFT=37,UP=38,RIGHT=39,DOWN=40,SPACE=32,R=82;
let key;
let last;   
let started=false,paused=true,first=false;
let forengine=true,crashed=false;
let a=false,b=true,c=true,color=false;
var obs,obstraction;
let cx,cy,dx,dy;
let forcolor=0;
let obs1h,obs1w,obs1x,obs1y;
let obs2h,obs2w,obs2x,obs2y;
let obs3h,obs3w,obs3x,obs3y;
let coinx,coiny,coinh,coinroad;
let obstractionh,obstractionw,obstractionx,obstractiony=500,obsspeed=0;
canvas.style.marginLeft=(window.innerWidth-canvas.width-30)/2 +'px';
canvas.style.marginTop=(window.innerHeight-canvas.height-80)/2 +'px';
let x,y,xx,yy;
let score=0;
let i,j,temp;
let msg=document.getElementById('msg');
const car=new Image();
const coin=new Image();
coin.src='coin.jpg';
const obs1=new Image();
obs1.src='board1.jpeg';
const obs2=new Image();
obs2.src='car1.jpeg';
const obs3=new Image();
obs3.src='cross1.jpeg';
let hscr=[];
const startsound=new Audio();
startsound.src='Car_start.mp3';
const movesound=new Audio();
movesound.src='Car_Moving.mp3';
const carcrashedsound=new Audio();
carcrashedsound.src='Car_Crash.mp3';
const coin_grab=new Audio();
coin_grab.src='coin_grab.mp3';
const buttonclicksound=new Audio();
buttonclicksound.src='keydown.mp3';


function drawroad(n=0)
{
    track.clearRect(0,0,600,500)
    let x1=0,y1=0,x2=0,y2=500,x,y;
    x=0,y=0;
    if(n==1)
    {
        canvas.style.background='black';
        while(x==y)
        {
            
            track.beginPath();
            if(x1%2==0)
                track.strokeStyle='darkgreen';
            else 
                track.strokeStyle='green';
            track.moveTo(x1,y1);
            track.lineTo(x2,y2);
            track.stroke();
            track.closePath();
            x1++;
            x2+=.5;
            if(x1==150 && x2==75)
                break;
        }
        x1=600,x2=600;
        while(true)
        {
            track.beginPath();
            if(x1%2==0)
                track.strokeStyle='darkgreen';
            else 
                track.strokeStyle='green';
            track.moveTo(x1,y1);
            track.lineTo(x2,y2);
            track.stroke();
            x1--;
            x2-=.5;
            if(x1==450 && x2==525)
                break;
        }
    }
    car.src='car1.jpeg';    
    car.onload=()=>{track.drawImage(car,carx,cary,carw,carh);};

    track.strokeStyle='white';

    track.beginPath();
    track.moveTo(75,500);
    track.lineTo(150,0);
    track.stroke();
    track.closePath();

    // track.beginPath();
    // track.moveTo(80,500);
    // track.lineTo(87.5,450);
    // track.stroke();
    // track.closePath();

    x=80,y=500;
    xx=80,yy=500;
    // xx=155,yy=0;
    if(forcolor%8==0)
    {
        track.strokeStyle='white';     
        forcolor=0;
        color=true;
    }
    else if(forcolor%4==0)
    {
        track.strokeStyle='black';
        color=false;
    }
    forcolor++;
    while(true) //  80 500  95 400   110 300  125 200   140 100   155 0
    {
        if(color)
        {
            track.strokeStyle='white';     
            color=false;
        }
        else
        {
            track.strokeStyle='black';
            color=true;
        }
        xx+=7.5;
        yy-=50;
        track.beginPath();
        track.moveTo(x,y);
        track.lineTo(xx,yy);
        track.stroke();
        track.closePath();
        x+=7.5;
        y-=50;
        if(xx>=150 && yy==0)
            break;  
    }

    x=520,y=500;
    xx=520,yy=500;
    while(true) //  80 500  95 400   110 300  125 200   140 100   155 0
    {
        if(color)
        {
            track.strokeStyle='white';     
            color=false;
        }
        else
        {
            track.strokeStyle='black';
            color=true;
        }
        xx-=7.5;
        yy-=50;
        track.beginPath();
        track.moveTo(x,y);
        track.lineTo(xx,yy);
        track.stroke();
        track.closePath();
        x-=7.5;
        y-=50;
        if(xx>=445 && yy==0)
            break;  
    }

    track.strokeStyle='white';     

    track.moveTo(225,500);
    track.lineTo(250,0);
    track.stroke();
    track.closePath();

    track.moveTo(375,500);
    track.lineTo(350,0);
    track.stroke();
    track.closePath();

    track.moveTo(525,500);
    track.lineTo(450,0);
    track.stroke();
    track.closePath();

    track.moveTo(525,500);
    track.lineTo(450,0);
    track.stroke();
    track.closePath();

    if(!started)
    {
        // msg.innerHTML='!! Click space to Start !!';
        msg.style.marginLeft=((window.innerWidth)-(msg.clientWidth))/2+'px';
        track.font = "bold 40px monoscope";
        track.fillStyle = "gold";
        track.textAlign = "center";
        track.fillText('!Click Space to start!',300,230);
    }
}

window.addEventListener('keydown',clicked);

function clicked(event)
{
    key=event.keyCode;
    // alert(key)
    if(key===SPACE)
    {
        buttonclicksound.play();
        if(!started)
        {
            started=true;
            paused=false;
            drawroad(1);
            first=true;
           
            startsound.play()
            msg.innerHTML='!! Click space to Pause !!';
            msg.style.marginLeft=((window.innerWidth)-(msg.clientWidth))/2+'px';
            requestAnimationFrame(run);
        }
        else if(!paused && started && !crashed)
        {
            msg.innerHTML='!! Click space to Play !!';
            msg.style.marginLeft=((window.innerWidth)-(msg.clientWidth))/2+'px';
            paused=true;
        }
        else if(paused && started && !crashed)
        {
            paused=false;
            msg.innerHTML='!! Click space to Pause !!';
            msg.style.marginLeft=((window.innerWidth)-(msg.clientWidth))/2+'px';
            requestAnimationFrame(run);
        }
    }
    else if(key===LEFT && carx>r1 && started && !paused)
    {
        carx-=8;
    }
    else if(key===RIGHT && carx<r3 && started && !paused)
    {
        carx+=8;
    }
    else if(key==UP && cary>60 && started && !paused)
    {
        r1+=.25;
        cary-=1.95;
        carh-=.2;
        carw-=.2;
        if(carx>r1-20 && carx<r2-20)
        {
            carx+=.3;
        }
        else if(carx>=r3-40)
        {
            carx-=.1;
        }
        else if(carx>=r2+10&& carx<r3)
        {
            carx+=.08;
        }
        
    }
    else if(key==DOWN && cary<320 && started && !paused)
    {
        r1-=.25;
        cary+=1.95;
        carh+=.2;
        carw+=.2;
        if(carx>r1-20 && carx<r2-20)
        {
            carx-=.3;
        }
        else if(carx>=r3-40)
        {
            carx+=.1;
        }
        else if(carx>=r2+10 && carx<r3)
        {
            carx-=.6;
        }
    
    }
    else if(key==R && crashed)
    {
        msg.innerHTML='!! Click Space to Start !!';
        msg.style.marginLeft=((window.innerWidth)-(msg.clientWidth))/2+'px';
        buttonclicksound.play();
        carx=250;
        carw=100;
        carh=140;
        cary=320;
        crashed=false;
        started=false;
        // obstractionh=0;
        obstractiony=500;
        // obstractionw=0;
        document.getElementById('high').innerHTML='High Score :'+(Math.ceil(hscr[0]));
        document.getElementById('scr').innerHTML='Score :'+(Math.ceil(score/2));
        // obstractionx=0;
        drawroad(1);

    }

}

function decideobs()
{
    obs=(Math.random()*3 | 0)+1;
    // obs=1;
    console.log(obs);
    if(last==obs)
    {
        return decideobs();
    }
    if(!started && obs==2)
    {
        return decideobs();
    }
    last=obs;
    obstractiony=-80;
    // obs=3;
    if(obs==1)
    {
        // alert('in')
        obstractionw=80;
        obstractionh=80;
        obstractionx=160; 
    }
    else if(obs==2)
    {
        obstractionw=60; // 50 70 260
        obstractionh=90;
        obstractionx=260;
    }
    else if(obs==3)
    {
        obstractionw=50;
        obstractionh=70;
        obstractionx=350;
    }
}
function decidecoin()
{
    coinroad=(Math.random()*3|0)+1;
    // coinroad=3;
    if(coinroad==obs)
    {
        return decidecoin();
    }
    coiny=-80;
    coinh=70;
    if(coinroad==1)
    {
        coinx=160;
    }
    else if(coinroad==2)
    {
        coinx=265;
    }
    else if(coinroad==3)
    {
        coinx=354;
    }
}
decideobs();
decidecoin();

function run()
{
    drawroad(1);
    
    if(startsound.ended)
    {
        movesound.started=true;
        movesound.play();
    }
    // 
    // movesound.loop=true;
    if(forengine)
    {
        track.drawImage(car,carx+1,cary,carw,carh);
        forengine=false;
    }
    else
    {
        track.drawImage(car,carx,cary,carw,carh);
        forengine=true;
    }
    if(obstractiony>=500 || coiny>=500)
    {
        obsspeed=0;
        requestAnimationFrame(decideobs);
        requestAnimationFrame(decidecoin);
    }
    
    if(obs==1)
    {
        track.drawImage(obs1,obstractionx,obstractiony,obstractionw,obstractionh);
        obstractionx-=obsspeed*.5;
        obstractionw+=obsspeed*.4;    
    }
    else if(obs==2)
    {
        track.drawImage(obs2,obstractionx,obstractiony,obstractionw,obstractionh);
        obstractionx-=obsspeed*.05;
        obstractionw+=obsspeed*.45;
        obstractionh+=obsspeed*.5;
    }
    else
    {
        track.drawImage(obs3,obstractionx,obstractiony,obstractionw,obstractionh);
        obstractionx+=obsspeed*.5;
        obstractionw+=obsspeed*.35;
        obstractionh+=obsspeed*.5;
    }
      
    if(coinroad==1)
    {
        coinx-=obsspeed*.4;
        coinh+=obsspeed*.2;
    }
    else if(coinroad==2)
    {
        coinx-=obsspeed*.05;
        coinh+=obsspeed*.25;
    }
    else if(coinroad==3)
    {
        coinx+=obsspeed*.4;
        coinh+=obsspeed*.2;
    }

    obstractiony+=obsspeed*4;
    coiny+=obsspeed*4;
    obsspeed+=.015;
    
    // cx = Math.max(carx,Math.min(coinx,carx+carw));
    // cy = Math.max(cary,Math.min(coiny,cary+carh));
    
    // dx=coinx-cx;
    // dy=coiny-cy;

    // dx*=dx;
    // dy*=dy;

    // if((dx+dy)<((coinh/2)*(coinh/2)))
    if(carx<=coinx+(coinh*3/4) && carx+carw>=coinx+(coinh/4) && cary<=coiny+(coinh*3/4) && cary+carh>=coiny+(coinh/2))
    {
        if(!a)
            coin_grab.play();
        a=true;
    }
    else if(a && coiny>cary)
    {}
    else
    {
        track.drawImage(coin,coinx,coiny,coinh,coinh)
        a=false;
    }

    if(a && b)
    {
        score++;
        console.log('Score:'+(score));
        b=false;
    }

    if(coiny>=500)
    {
        b=true;
    }
    
    document.getElementById('scr').innerHTML='Score : '+(Math.ceil(score/2));
    if(carx<=obstractionx+obstractionw && carx+carw>=obstractionx && cary<=obstractiony+obstractionh && cary+carh>=obstractiony)
    {
        
        movesound.pause();
        carcrashedsound.play();
        score/=2;
        hscr.push(score);
        for(i=0;i<hscr.length;i++)
        {
            for(j=0;j<hscr.length;j++)
            {
                if(hscr[j] > hscr[j+1])
                {
                    temp=hscr[j]
                    hscr[j]=hscr[j+1]
                    hscr[j+1]=temp
                }
            }
        }
        hscr.reverse();
        console.log(hscr);
        if(score==hscr[0] && score!=0)
        {
            track.fillStyle='red';
            track.fillText('High Score attained',300,140);    
        }
        track.fillStyle='gold';
        track.fillText('!! Car Crashed !!',300,90);
        // track.fillText('Click R to Re-start!',300,200);
        track.drawImage(car,carx,cary,carw,carh);
        score=0;
        crashed=true;
        msg.innerHTML='!! Click R to Re-Start !!';
        msg.style.marginLeft=((window.innerWidth)-(msg.clientWidth))/2+'px';
    }
    else if(paused)
    {movesound.pause()}
    else
    {
        requestAnimationFrame(run);
    }
    
}