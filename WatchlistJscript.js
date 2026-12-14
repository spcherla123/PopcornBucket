
    // Watching Movies
let watchingMovies = JSON.parse(localStorage.getItem("watchingMovies")) || [];
        function addWatchingMedia() {
            const input = document.getElementById("watchingInput");
            const movie = input.value.trim();

            if (movie === "") {
                alert("Please enter a movie or series title.");
                return;
            }

            watchingMovies.push(movie);
            input.value = "";

            saveLists();
            displayWatchingMovies();
        }

        function removeWatchingMovie(index) {
            watchingMovies.splice(index, 1);

            saveLists();
            displayWatchingMovies();
        }

        function displayWatchingMovies() {
            const list = document.getElementById("watchingList");
            list.innerHTML = "";

            watchingMovies.forEach((movie, index) => {
                const li = document.createElement("li");

                li.innerHTML = `
                    ${movie}
                    <button class="delete-btn"
                            onclick="removeWatchingMovie(${index})">
                        Remove
                    </button>
                `;
                
                li.innerHTML = `
                    ${movie}
                    <button onclick="markAsWatched(${index})">
                        Watched
                    </button>
                    <button onclick="removeWatchingMovie(${index})">
                        Remove
                    </button>
                `;

                list.appendChild(li);
            });
        }

    //Watched Movies
let watchedMovies = JSON.parse(localStorage.getItem("watchedMovies")) || [];

        function addWatchedMedia() {
            const input = document.getElementById("watchedInput");
            const movie = input.value.trim();

            if (movie === "") {
                alert("Please enter a movie or series title.");
                return;
            }

            watchedMovies.push(movie);
            input.value = "";

            saveLists();
            displayWatchedMovies();
        }

        function removeWatchedMovie(index) {
            watchedMovies.splice(index, 1);

            saveLists();
            displayWatchedMovies();
        }

        function displayWatchedMovies() {
            const list = document.getElementById("watchedList");
            list.innerHTML = "";

            watchedMovies.forEach((movie, index) => {
                const li = document.createElement("li");

                li.innerHTML = `
                    ${movie}
                    <button class="delete-btn"
                            onclick="removeWatchedMovie(${index})">
                        Remove
                    </button>
                `;

                

                list.appendChild(li);
            });
        }

        function markAsWatched(index) {
    const movie = watchingMovies.splice(index, 1)[0];
    watchedMovies.push(movie);

    saveLists();

    displayWatchingMovies();
    displayWatchedMovies();
}

function refreshLists() {
    displayWatchingMovies();
    displayWatchedMovies();
}

refreshLists();

function saveLists() {
    localStorage.setItem("watchingMovies", JSON.stringify(watchingMovies));
    localStorage.setItem("watchedMovies", JSON.stringify(watchedMovies));
}

