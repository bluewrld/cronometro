const zerar = document.querySelector('.zerar');
const relogio = document.querySelector('.relogio');
let segundos = 0;
let timer;

function getTimeFromSeconds(segundos){
    const data = new Date(segundos * 1000);

    return data.toLocaleTimeString('pt-BR', {
        hour12: false,
        timeZone: 'UTC'
    });
}

function iniciaRelogio(){
    timer = setInterval(function() {
        segundos++
        relogio.innerHTML = getTimeFromSeconds(segundos);
    }, 1000);
}

document.addEventListener('click', function(e) {
    const el = e.target;

    if (el.classList.contains('iniciar')){
        clearInterval(timer);
        iniciaRelogio();
        relogio.classList.remove('pausado');
    }

    if (el.classList.contains('pausar')){
        clearInterval(timer);
        relogio.classList.add('pausado');
    }

    if (el.classList.contains('zerar')){
        segundos = 0;
        clearInterval(timer);
        relogio.innerHTML = '00:00:00'
        relogio.classList.remove('pausado');
    }
});