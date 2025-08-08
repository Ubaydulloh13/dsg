let son = prompt("Iltimos son kiriting")
son = Number(son);
if(isNaN(son)){
    alert("Iltimos son kiriting");
}
else if(son % 3 == 0){
    alert("u son 3ga qoldili bo'linadi")
}
else{
    alert("Bu son 3ga qoldiqli bo'linmaydi")
}
baho=prompt("Imtihondan olgan bahoyingizni kiriting 1 dan 5 gacha")
if(baho==5){
    alert("Alo")
}
else if(baho==4) {
    alert("Yaxshi")
}
else if (baho==3){
    alert("Qoniqarli")
}
else if (baho==2){
    alert("Qoniqarsiz")
}
else if (baho==1){
    alert("Yomon")
}

siu=prompt("Rang kiriting")
if(siu=="qizil"){
    alert("Toxta")
}
else if (siu=="sariq"){
    alert("Tayorlan")
}
else if(siu=="yashil"){
    alert("Yur")
}
else{
    alert("Bunday rang yoq")
}