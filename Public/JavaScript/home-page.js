import * as TMDB from './tmdb_wrapper.js';
import * as Utils from './utils.js';


Utils.setupProfile();
Utils.SetupMediaCards();
Utils.SetupRatingModal();

function searchMovies(event) {

    // Check if the Enter key was pressed
    if (event.key === "Enter") {

        let searchText = document.getElementById("movieSearch").value;

        if (searchText.trim() === "") 
        {
            alert("Please enter a movie name.");

        } else {

            //alert("You searched for: " + searchText);
            window.location.href = `../HTML/search-results-page.html?type=movies&query=${searchText}&page=1`;
        }
    }
}
document.getElementById('movieSearch').addEventListener('keydown', searchMovies);

try {
    const movies = await TMDB.GetTrendingAll();

const featureImage1 = document.getElementById('feature-image1');
    const featureImage2 = document.getElementById('feature-image2');
    

    let index = 0;
    const maxNumber = movies.length - 1; // Cycles through 0, 1, 2, 3, 4
    

    featureImage2.classList.remove("show");
    featureImage2.classList.add("fade");
    featureImage1.src = TMDB.GetImageUrl(movies[0].BackdropPath, 'w1280');;
    featureImage1.classList.remove("fade");
    featureImage1.classList.add("show");



    let isImg1Active = true;

    const timerId = setInterval(() => {
        index = (index + 1) % maxNumber;
        const nextSrc = TMDB.GetImageUrl(movies[index].BackdropPath, 'w1280');
        
        if (isImg1Active) {
            featureImage1.classList.remove("show");
            featureImage1.classList.add("fade");
            featureImage2.src = nextSrc;
            featureImage2.classList.remove("fade");
            featureImage2.classList.add("show");
           
        } else {
            featureImage2.classList.remove("show");
            featureImage2.classList.add("fade");
            featureImage1.src = nextSrc;
            featureImage1.classList.remove("fade");
            featureImage1.classList.add("show");
        
        }

        isImg1Active = !isImg1Active;
        console.log(index);
    }, 5000);

    const grid = document.getElementById('trending-all-grid');
    grid.innerHTML = ''; // Clear out any old text
    
    movies.forEach(movie => {
        // 1. Create a container card for the single movie
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';
        
        
        // 2. Combine the base image URL with the backdrop path
        // use a fallback image in case the movie doesn't have a backdrop
        const backdropUrl = TMDB.GetImageUrl(movie.PosterPath);

       
        // 3. Inject the wide backdrop image and the title underneath
        const savedRating = localStorage.getItem(`rating_${movie.ID}`);

        movieCard.innerHTML = Utils.CreateMediaCard(movie.ID, movie.TitleOrName, backdropUrl, savedRating);
    
        grid.appendChild(movieCard);
    });
} catch (error) {
    console.error("Oops! Couldn't load the popular movies:", error);
}

// Popular movies
try {       
    const movies = await TMDB.GetPopularMovies();

    const grid = document.getElementById('movie-grid');
    grid.innerHTML = ''; // Clear out any old text

    movies.forEach(movie => {
        // 1. Create a container card for the single movie
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';

        // 2. Combine the base image URL with the backdrop path
        // use a fallback image in case the movie doesn't have a backdrop

        const backdropUrl = TMDB.GetImageUrl(movie.PosterPath);


         // 3. Inject the wide backdrop image and the title underneath
        const savedRating = localStorage.getItem(`rating_${movie.ID}`);

        // 3. Inject the wide backdrop image and the title underneath
        movieCard.innerHTML = Utils.CreateMediaCard(movie.ID, movie.Title, backdropUrl, savedRating);

        // 4. Throw it onto your webpage grid
        grid.appendChild(movieCard);
    });
} catch (error) {
    console.error("Oops! Couldn't load the popular movies:", error);
}

document.querySelectorAll(".movie-scroll-container").forEach(container => {
    container.addEventListener("wheel", event => {
        if (event.deltaY !== 0) {
            event.preventDefault();
            container.scrollLeft += event.deltaY;
        }
    }, { passive: false });
});

Utils.SetupFooter();