export function setupProfile() {
    const name = localStorage.getItem("loggedInUsername");
    const profileNameElement = document.getElementById('profile-name');
    profileNameElement.textContent = name;
}

let currentMovieID = 0;

// Get the full list
export function getAllRatings() {
    return JSON.parse(localStorage.getItem('ratings')) || {};
}

function saveRating(movieID, rating) {
    const ratings = getAllRatings();
    ratings[movieID] = rating;
    localStorage.setItem('ratings', JSON.stringify(ratings));
}

function removeRating(movieID) {
    const ratings = getAllRatings();
    delete ratings[movieID];
    localStorage.setItem('ratings', JSON.stringify(ratings));
}

// Open a modal
export function openRatingModal(movieID, title) {
    const modal = document.getElementById('homepage-rating-modal');
    const stars = modal.querySelectorAll('.star-rating .popcorn');
    const display = modal.querySelector('.rating-display');
    modal.setAttribute('data-id', `${movieID}`);


    const ratings = getAllRatings();
    const savedRating = ratings[movieID]; // Returns "5", or undefined if not rated

    currentMovieID = `${movieID}`;

    const titleElement = document.getElementById('homepage-rating-modal-title');
    titleElement.textContent = title;

    if (savedRating) {
        updateStars(stars, savedRating);
        display.textContent = `Rated: ${savedRating}/5`;
        //ratedContainer.appendChild(card);
    } else {
        updateStars(stars, '0');
        // unratedContainer.appendChild(card);
    }

    if (modal) {
        modal.hidden = false;
    }
}

// Close a modal
export function closeRatingModal() {
    const modal = document.getElementById('homepage-rating-modal');

    if (modal) {
        modal.hidden = true;
    }

}

export function SetupRatingModal() {
    // Close a modal when clicking outside its content
    document.querySelectorAll(".movie-rating-modal").forEach((modal) => {
        modal.addEventListener("click", (event) => {
            if (event.target === modal) {
                modal.hidden = true;
            }
        });
    });

    // Close modals when Escape is pressed
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            document.querySelectorAll(".movie-rating-modal").forEach((modal) => {
                modal.hidden = true;
            });

            window.location.reload();
        }
    });

    const info = document.getElementById('homepage-rating-info');

   
    const stars = info.querySelectorAll('.star-rating .popcorn');
    const movieID = info.getAttribute('data-id');
    const display = info.querySelector('.rating-display');
    const resetBtn = info.querySelector('.reset-btn');

    

    stars.forEach(star => {
        star.addEventListener('click', () => {
            const info = document.getElementById('homepage-rating-info');
            const movieID = currentMovieID;

            const value = star.getAttribute('data-value');
            saveRating(movieID, value);
            updateStars(stars, value);
            display.textContent = `Rated: ${value}/5`;
            //ratedContainer.appendChild(card);
            
        });
    });

    resetBtn.addEventListener('click', () => {
       removeRating(currentMovieID);
        updateStars(stars, 0);
        display.textContent = "No Rating Yet";
        //unratedContainer.appendChild(card);
    });   
}


function updateStars(stars, rating) {
    stars.forEach(star => {
        const val = star.getAttribute('data-value');
        if (val <= rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}    

export function SetupFooter() {
        // for footer
        fetch('footer.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('footer').innerHTML = data;
        });
}

function ToggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
}

export function SetupHeader() {
    // for footer
    fetch('header.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('header').innerHTML = data;
    });

 
    // Setup the back to home menu button
    window.OnHomeButtonPressed  = function(event) {
        event.stopPropagation();
        window.location.href = `../HTML/PopcornBucket.html`;
    }

    window.OnHeaderButtonPressed = function(event, buttonName) {
        event.stopPropagation();

        if(buttonName == 'theme') {
            ToggleTheme();
        }
        else {
            alert("Pressed menu button: " + buttonName );
        }
    };
}

export function CreateMediaCard(InID, InTitle, InBackdropURL, InYourRating) {

    let ratingHTML;
    if(InYourRating > 0) {
        ratingHTML = `${InYourRating} / 5🍿`;
    }
    else {
        ratingHTML = `-🍿`;

    }

    return `<a href="media-details.html?movie=${InID}" class="movie-link">
               <div class="movie-card">
                   <img src="${InBackdropURL}" alt="${InTitle} Backdrop" class="movie-backdrop-img">
                   <h3 class="movie-title">${InTitle}</h3>
                   <div class="movie-your-rating"> Your Rating: ${ratingHTML} </div>
               </div>
           </a>
    
           <div class="movie-options-wrapper">
               <button class="movie-options-button" onclick="OnMovieOptionsPressed(event, ${InID})"> </button>
               <div class="movie-options-menu"> 
                   <button onclick="AddToWatchlist(event, ${InID})"> Add to Watchlist </button>
                   <button onclick="RateMovie(event, ${InID}, '${InTitle}')"> Rate </button>
               </div>
           </div>
           `

           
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

    window.RateMovie = function(event, movieId, title) {
        event.stopPropagation();
        openRatingModal(movieId, title);
    };

}


// Search callback function
// Runs when the user enters something into the search bar

export function SetupLargeSearch() {

    window.searchMovies = function(event) {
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
}