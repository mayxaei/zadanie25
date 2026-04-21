const div = document.getElementById('kontener');
div.addEventListener('click', () => {
    const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16);
    div.style.backgroundColor = randomColor;
})

div.addEventListener('mouseover', () => {
    div.style.fontSize = '2em';
})
div.addEventListener('mouseout', () => {
    div.style.fontSize = '1em';
})

const paragraf = document.querySelector('.wyroznione');
paragraf.addEventListener('dblclick', () => {
    paragraf.textContent = 'Powiat radomski';
})
paragraf.addEventListener('mouseover', () => {
    console.log(paragraf.textContent);
})

document.addEventListener('DOMContentLoaded', () => {
    const poleTekstowe = document.getElementById('artykul');
    const licznik = document.getElementById('licznik');
    if (poleTekstowe && licznik) {
        poleTekstowe.addEventListener('keypress', function(event) {
            poleTekstowe.style.width = (poleTekstowe.offsetWidth + 1) + "px";
            if (event.key >= '0' && event.key <= '9') {
                licznik.innerText += event.key;
            }
        });
    }
});