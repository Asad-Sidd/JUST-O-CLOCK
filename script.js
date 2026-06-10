let hrs=document.getElementById("hrs");
let min=document.getElementById("min");
let sec=document.getElementById("sec");

setInterval(()=>{
    let ct=new Date();

hrs.innerHTML=(ct.getHours()<10?"0":"")+ct.getHours();
min.innerHTML=(ct.getMinutes()<10?"0":"")+ct.getMinutes();
sec.innerHTML=(ct.getSeconds()<10?"0":"")+ct.getSeconds();

},1000)
