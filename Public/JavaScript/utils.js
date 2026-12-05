export function CreateMediaCard(InID, InTitle, InBackdropURL) {
    return `<a href="media-details.html?movie=${InID}" class="movie-link">
               <div class="movie-card">
                   <img src="${InBackdropURL}" alt="${InTitle} Backdrop" class="movie-backdrop-img">
                   <h3 class="movie-title">${InTitle}</h3>
               </div>
           </a>
    
           <div class="movie-options-wrapper">
               <button class="movie-options-button" onclick="OnMovieOptionsPressed(event, ${InID})"> </button>
               <div class="movie-options-menu"> 
                   <button onclick="AddToWatchlist(event, ${InID})"> Add to Watchlist </button>
                   <button onclick="RateMovie(event, ${InID})"> Rate </button>
               </div>
           </div>`
};

export function SetupMediaCards() {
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
        alert("Rating movie " + movieId);
    };

}