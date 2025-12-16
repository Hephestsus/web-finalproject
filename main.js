
const heroes = [
    {
        title: "Invincible vs InvincibleS",
        Chapter: "#60",
        img: "https://static0.srcdn.com/wordpress/wp-content/uploads/2024/03/invincible-versions-fly-together-in-crossover-war-comic.jpg?q=70&fit=crop&w=825&dpr=1",
        description: "Unequal battle"
    },
    {
        title: "Invincible vs Conquest",
        Chapter: "#62",
        img: "https://arousinggrammar.com/wp-content/uploads/2014/07/invincibleconquest17.jpg?w=584",
        description: "One of the hardest battles"
    },
    {
        title: "Spider-Man",
        Chapter: "Invincible",
        img: "images/marvel1.jpg",
        description: "Friendly neighborhood hero"
    }
];

function loadLocalHero() {
    let hero = heroes[Math.floor(Math.random() * heroes.length)];

    $('#comicContainer').html(`
        <div class="comic">
            <h2>${hero.title}</h2>
            <img src="${hero.img}">
            <p>${hero.description}</p>
            <strong>${hero.universe}</strong>
        </div>
    `);
}

function loadXkcdComic() {
    let randomNum = Math.floor(Math.random() * 2000) + 1;

    let apiUrl = `https://api.allorigins.win/raw?url=https://xkcd.com/${randomNum}/info.0.json`;

    $.getJSON(apiUrl)
        .done(function (data) {
            $('#comicContainer').html(`
                <div class="comic">
                    <h2>${data.title} (#${data.num})</h2>
                    <img src="${data.img}" alt="${data.alt}">
                    <p>${data.alt}</p>
                </div>
            `);
        })
        .fail(function () {
            alert("Ошибка загрузки API");
        });
}

$('#loadComic').click(function () {
    let mode = $('#mode').val();

    if (mode === 'xkcd') {
        loadXkcdComic();
    } else {
        loadLocalHero();
    }
});
