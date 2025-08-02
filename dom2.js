/*
Crea un file html con le seguenti caratteristiche:
un input per il titolo
una textarea per inserire un paragrafo
un bottone per creare l’articolo

Al click sul bottone, crea un articolo popolato dai valori prelevati dai due input
inserire nell’articolo anche la data di pubblicazione tramite questa istruzione → Date - JavaScript | MDN

let date = new Date();
let formatDate = date.toLocaleDateString()

EXTRA:
fai in modo che, cliccando sul bottone crea articolo, se titolo o paragrafo sono vuoti, esca un alert che informi l’utente del problema
fai in modo che, una volta creato l’articolo, gli input vengano puliti*/


let input = document.querySelector('input');
let text = document.querySelector('textarea');
let btn = document.querySelector('button');
let contaier = document.querySelector('.container');

btn.addEventListener('click', ()=>{
    let date = new Date();
    let formatDate = date.toLocaleDateString();
    if(input.value == `` && text.value == ``){
        alert(`Il campo è vuoto, inserisci per creare l'articolo`);
    }else{
        let div = document.createElement('div');
        div.style.backgroundColor = `#7FEDDF`;
        div.style.padding = `20px`;
        div.style.marginTop = `20px`;
        div.style.border = `2px solid black`;
        div.innerHTML = `<h2>${input.value}</h2> <p>${text.value}</p> <i>${formatDate}</i>`;
        contaier.appendChild(div);
        input.value =``;
        text.value = ``;
    }
})