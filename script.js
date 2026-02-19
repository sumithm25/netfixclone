if (!localStorage.getItem('currentUser')) {
    window.location.href = 'auth.html';
}

const API_KEY = 'a74f430619bbd8da0ecd49683b8898bb';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_URL = 'https://image.tmdb.org/t/p/original';

const requests = {
    fetchTrending: `${BASE_URL}/trending/all/week?api_key=${API_KEY}`,
    fetchTopRated: `${BASE_URL}/movie/top_rated?api_key=${API_KEY}`,
    fetchActionMovies: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=28`,
    fetchComedyMovies: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=35`,
};

async function fetchData(url) {
    try {
        const response = await fetch(url);
        const data = await response.json();
        return data.results;
    } catch (error) {
        console.error('Error fetching data:', error);
        return [];
    }
}

function createRow(title, movies, isLarge = false) {
    const rowDiv = document.createElement('div');
    
    const rowTitle = document.createElement('h2');
    rowTitle.className = 'row-title';
    rowTitle.textContent = title;
    
    const postersDiv = document.createElement('div');
    postersDiv.className = 'row-posters';
    
    movies.forEach(movie => {
        const poster = movie.poster_path || movie.backdrop_path;
        if (poster) {
            const img = document.createElement('img');
            img.className = isLarge ? 'row-poster row-poster-large' : 'row-poster';
            img.src = `${IMG_URL}${poster}`;
            img.alt = movie.title || movie.name;
            postersDiv.appendChild(img);
        }
    });
    
    rowDiv.appendChild(rowTitle);
    rowDiv.appendChild(postersDiv);
    
    return rowDiv;
}

async function setHero() {
    const movies = await fetchData(requests.fetchTrending);
    const randomMovie = movies[Math.floor(Math.random() * movies.length)];
    
    const hero = document.getElementById('hero');
    hero.style.backgroundImage = `url(${IMG_URL}${randomMovie.backdrop_path})`;
    
    document.querySelector('.hero-title').textContent = randomMovie.title || randomMovie.name;
    document.querySelector('.hero-overview').textContent = 
        randomMovie.overview.length > 150 
            ? randomMovie.overview.substring(0, 150) + '...' 
            : randomMovie.overview;
}

async function loadRows() {
    const trending = await fetchData(requests.fetchTrending);
    document.getElementById('trending').appendChild(createRow('Trending Now', trending, true));
    
    const topRated = await fetchData(requests.fetchTopRated);
    document.getElementById('topRated').appendChild(createRow('Top Rated', topRated));
    
    const action = await fetchData(requests.fetchActionMovies);
    document.getElementById('action').appendChild(createRow('Action Movies', action));
    
    const comedy = await fetchData(requests.fetchComedyMovies);
    document.getElementById('comedy').appendChild(createRow('Comedy Movies', comedy));
}

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

setHero();
loadRows();

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'auth.html';
}
