import * as TMDB from '../JavaScript/tmdb_wrapper.js';

// Gather URL params
const urlParams = new URLSearchParams(window.location.search);
const type = urlParams.get('type');
const query = urlParams.get('query');
// Ensure that the page param is read as a number
const page = Number(urlParams.get('page')); 

// Set events
//
// This event opens the media options floating menu (Add to watchlist and rate) 
window.OnMovieOptionsPressed = function(event, movieId) {
    // Mark this event as handled 
    event.stopPropagation();

    // Get the menu element as a sibling of the options button
    const currentMenu = event.currentTarget.nextElementSibling;
    const isAlreadyOpen = currentMenu.classList.contains('show');

    // Hide all other open floating menus
    document.querySelectorAll('.movie-options-menu.show').forEach(menu => {
        menu.classList.remove('show');
    });

    // Show the menu if its not already
    if(!isAlreadyOpen) {
        currentMenu.classList.add('show');
    }

   // alert("Options pressed for movie ID: " + movieId);
};

// Hide the floating menus if user clicks in a blank space.
window.addEventListener('click', () => {
    document.querySelectorAll('.movie-options-menu.show').forEach(menu => {
        menu.classList.remove('show');
    });
});

// Placeholder event functions for the media options
window.AddToWatchlist = function(event, movieId) {
    event.stopPropagation();
    alert("Added movie " + movieId + " to watchlist!");
};

window.RateMovie = function(event, movieId) {
    event.stopPropagation();
    alert("Sharing movie " + movieId);
};

// Search callback function
// Runs when the user enters something into the search bar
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

// Subscribe to the search bars keydown event to search when user presses enter
document.getElementById('movieSearch').addEventListener('keydown', searchMovies);

//-----------------------------------------------------------------------------------------------------------------------
// Set up page elements
// - Sidebar data
// - Grid results 
// - Page select
//-----------------------------------------------------------------------------------------------------------------------

let peopleResultCount = document.getElementById("sidebar-element-People-count");
let tvResultCount = document.getElementById("sidebar-element-TVShow-count");
let movieResultCount = document.getElementById("sidebar-element-Movie-count");

// Setup the sidebar information and get the search results from the TMDB API
const movies = await TMDB.GetMoviesBySearch(query, page);
movieResultCount.textContent = movies.total_results;

const tvShows = await TMDB.GetShowsBySearch(query);
tvResultCount.textContent = tvShows.total_results;

const people = await TMDB.GetPersonBySearch(query);
peopleResultCount.textContent = people.total_results;

// Create the results grid based on the current search filter by media type
const grid = document.getElementById('search-results-grid');
grid.innerHTML = ''; // Clear out any old text

let totalPages;
if(type == 'movies') {

    // Initialize the total page count for setting up the page control later
    totalPages = movies.total_pages;

    movies.results.forEach(movie => {
        // Create a container card for the single movie
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card-base';

        // Placeholder image
        const fallbackUrl = '../Resources/MissingMedia.png';

        const backdropUrl = movie.poster_path 
            ? TMDB.GetImageUrl(movie.poster_path) 
            : fallbackUrl;

        // HTML
        movieCard.innerHTML = `
                 <a href="media-details.html?movie=${movie.id}" class="movie-link">
                    <div class="movie-card">
                        <img src="${backdropUrl}" alt="${movie.title} Backdrop" class="movie-backdrop-img">
                        <h3 class="movie-title">${movie.title}</h3>
                    </div>
                </a>
            
                <div class="movie-options-wrapper">
                    <button class="movie-options-button" onclick="OnMovieOptionsPressed(event, ${movie.id})"> </button>
                    <div class="movie-options-menu"> 
                        <button onclick="AddToWatchlist(event, ${movie.id})"> Add to Watchlist </button>
                        <button onclick="RateMovie(event, ${movie.id})"> Rate </button>
                    </div>
                </div>
        `;

        // 4. Throw it onto your webpage grid
        grid.appendChild(movieCard);
    });

} else if(type == 'shows') {

    // Initialize the total page count for setting up the page control later
    totalPages = tvShows.total_pages;
    
    tvShows.results.forEach(show => {
        // Create a container card for the single show
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';

        // Placeholder image
        const fallbackUrl = '../Resources/MissingMedia.png';

        const backdropUrl = show.poster_path 
            ? TMDB.GetImageUrl(show.poster_path) 
            : fallbackUrl;
              
        // HTML                    
        movieCard.innerHTML = `
                 <a href="media-details.html?show=${show.id}" class="movie-link">
                    <div class="movie-card">
                        <img src="${backdropUrl}" alt="${show.name} Backdrop" class="movie-backdrop-img">
                        <h3 class="movie-title">${show.name}</h3>
                    </div>
                </a>
            
                <div class="movie-options-wrapper">
                    <button class="movie-options-button" onclick="OnMovieOptionsPressed(event, ${show.id})"> </button>
                    <div class="movie-options-menu"> 
                        <button onclick="AddToWatchlist(event, ${show.id})"> Add to Watchlist </button>
                        <button onclick="RateMovie(event, ${show.id})"> Rate </button>
                    </div>
                </div>
        `;

        // 4. Throw it onto your webpage grid
        grid.appendChild(movieCard);
    });
} else if(type == 'people') {

    // Initialize the total page count for setting up the page control later
    totalPages = people.total_pages;
    
    people.results.forEach(person => {
        // Create a container card for the single person
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';

        // Placeholder image for people
        const fallbackUrl = '../Resources/MissingProfile.png';

        const backdropUrl = person.profile_path 
            ? TMDB.GetImageUrl(person.profile_path) 
            : fallbackUrl;

        // HTML                    
        movieCard.innerHTML = `
                 <a href="media-details.html?show=${person.id}" class="movie-link">
                    <div class="movie-card">
                        <img src="${backdropUrl}" alt="${person.name} Backdrop" class="movie-backdrop-img">
                        <h3 class="movie-title">${person.name}</h3>
                    </div>
                </a>
            
                </div>
        `;

        // 4. Throw it onto your webpage grid
        grid.appendChild(movieCard);
    });
}

//-----------------------------------------------------------------------------------------------------------------------
// - Page select
//-----------------------------------------------------------------------------------------------------------------------

// Additionally setup the header menu buttons
// At the moment only the homepage button is connected
let returnHomebutton = document.getElementById("home-button");

let lastPageButton = document.getElementById("page-button-last");
let secondPageButton = document.getElementById("page-button-second");
let thirdPageButton = document.getElementById("page-button-third");
let fourthPageButton = document.getElementById("page-button-fourth");
let firstPageButton = document.getElementById("page-button-first");

// Based on the total pages, distribute which page data
// goes to which of the five page buttons.
if(totalPages == 1) {
    firstPageButton.textContent = '';
    secondPageButton.textContent = '';
    thirdPageButton.textContent = '1';
    fourthPageButton.textContent = '';
    lastPageButton.textContent = '';
}
else if(totalPages == 2) {
    firstPageButton.textContent = '1';
    secondPageButton.textContent = '';
    thirdPageButton.textContent = '...';
    fourthPageButton.textContent = '';
    lastPageButton.textContent = '2';
}
else if(totalPages == 3) {
    firstPageButton.textContent = '1';
    secondPageButton.textContent = '...';
    thirdPageButton.textContent = '2';
    fourthPageButton.textContent = '...';
    lastPageButton.textContent = '3';
}
else if(totalPages == 5) {
    firstPageButton.textContent = '1';
    secondPageButton.textContent = '2';
    thirdPageButton.textContent = '3';
    fourthPageButton.textContent = '4';
    lastPageButton.textContent = '5';
}
else {
    
    lastPageButton.textContent = totalPages;

    if(page == 1 || page == 2) {
        secondPageButton.textContent = '2';
    }
    else {
        secondPageButton.textContent = '...';
    }

    if(page == 1 || page == 2 || page == 3) {
        thirdPageButton.textContent = '3';
    }
    else if(page == totalPages || page == (totalPages - 1) || page == (totalPages - 2)) {
        thirdPageButton.textContent = totalPages - 2;
    }
    else {
        thirdPageButton.textContent = page;
    }


    if(page == 1 || page == 2 || page == 3) {
        fourthPageButton.textContent = '...';
    }
    else if(page == totalPages || page == (totalPages - 1) || page == (totalPages - 2)) {
        fourthPageButton.textContent = totalPages - 1;
    }
    else {
        fourthPageButton.textContent = '...';
    }

    firstPageButton.textContent = '1';
}

// Setup the back to home menu button
returnHomebutton.onclick = function() {
    window.location.href = `../HTML/PopcornBucket.html`;
}

// Subscribe to the onclick callbacks with a function that reloads the results page with the new filters by page
firstPageButton.onclick = function() {
    window.location.href = `../HTML/search-results-page.html?type=${type}&query=${query}&page=1`;
};

secondPageButton.onclick = function() {
    if(secondPageButton.textContent != '...')
        window.location.href = `../HTML/search-results-page.html?type=${type}&query=${query}&page=${secondPageButton.textContent}`;
};

thirdPageButton.onclick = function() {
    window.location.href = `../HTML/search-results-page.html?type=${type}&query=${query}&page=${thirdPageButton.textContent}`;
};

fourthPageButton.onclick = function() {
    if(fourthPageButton.textContent != '...')
        window.location.href = `../HTML/search-results-page.html?type=${type}&query=${query}&page=${fourthPageButton.textContent}`;
};

lastPageButton.onclick = function() {
    window.location.href = `../HTML/search-results-page.html?type=${type}&query=${query}&page=${lastPageButton.textContent}`;
};

let nextPageButton = document.getElementById("page-button-forward");
let previousPageButton = document.getElementById("page-button-back");

nextPageButton.onclick = function() {
    if(page != totalPages)
        window.location.href = `../HTML/search-results-page.html?type=${type}&query=${query}&page=${page + 1}`;
};

previousPageButton.onclick = function() {
    if(page != 1)
        window.location.href = `../HTML/search-results-page.html?type=${type}&query=${query}&page=${page - 1}`;
};


// Subscribe to the onclicks for the sidebar tabs
document.getElementById('sidebar-element-TVShow').onclick = function() {
    window.location.href = `../HTML/search-results-page.html?type=shows&query=${query}&page=1`;
};

document.getElementById('sidebar-element-Movie').onclick = function() {
    window.location.href = `../HTML/search-results-page.html?type=movies&query=${query}&page=1`;
};

document.getElementById('sidebar-element-People').onclick = function() {
    window.location.href = `../HTML/search-results-page.html?type=people&query=${query}&page=1`;
};
    
