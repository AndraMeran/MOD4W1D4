//fare una funzione che fa la chiamata fetch al endpoint dato 
//fare una funzione che fa il ciclo sugli array di risultati e crea le card
//fare una funzione che crea html della card
const griglia = document.getElementById('searchSection')
const input = document.getElementById('searchField')
const button = document.getElementById('button-search')
button.addEventListener('click', (event) => {
    event.preventDefault()
    const search = input.value
    if (search === ' ') return
    getSongs(search)
    input.value = ''
})


function getSongs(searchValue = "eminem") {
    fetch("https://striveschool-api.herokuapp.com/api/deezer/search?q=" + searchValue) //rendiamo dinamica la ricerca
        .then(result => result.json()) //parsiamo il json
        .then(data => canzoniCard(data.data))
        .catch(error => console.log(error))
}
// getSongs()

function canzoniCard(songs) {
    griglia.innerHTML = ''
    for (let song of songs) {
        let card = rendercard(song)
        griglia.appendChild(card)
        //console.log(card)
        //console.log(song)
    }

}

function rendercard(song) {
    //<div class="card" style="width: 18rem;">
    //<img src="..." class="card-img-top" alt="...">
    //<div class="card-body">
    //<h5 class="card-title">Card title</h5>
    //<p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    //<a href="#" class="btn btn-primary">Go somewhere</a>
    //</div>
    //</div>
    const col = document.createElement('div')
    col.classList.add('col')

    const card = document.createElement('div')
    card.classList.add('card', 'h-100')
    col.appendChild(card)

    const img = document.createElement('img')
    img.classList.add('card-img-top', 'cover-img')
    img.src = song.album.cover_medium
    img.alt = 'album cover'
    card.appendChild(img)
    //img.style.backgroundImage = "url(" + song.album.cover_medium + ")"
    //img.style.backgroundSize = "cover"
    //img.style.height = '300px'
    //img.style.backgroundPosition = 'center'

    const cardBody = document.createElement('div')
    cardBody.classList.add('card-body')
    card.appendChild(cardBody)

    const h5 = document.createElement('h5')
    h5.classList.add('card-title')
    h5.innerText = song.title
    cardBody.appendChild(h5)

    const p = document.createElement('p')
    p.classList.add('card-text')
    p.innerText = song.album.title
    cardBody.appendChild(p)

    return col
}