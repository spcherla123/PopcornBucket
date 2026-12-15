// (Aiden Fitts, Daniel Curtiss, Leonardo Diera Ancic, Sai Pratham Cherla, John Krisko)
// Popcorn Bucket
//
// Main Author: Leonardo
//
// Copyright 2026 Popcorn Bucket Team
// All rights reserved.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.

import * as Utils from './utils.js';
import * as TMDB from './tmdb_wrapper.js';

Utils.SetupHeader();
Utils.SetupFooter();

/*function CreateMovieRatingCardHTML() {
    return `
                <h1 class="movie-rating-card-title">Movie 2</h1>
                <div class="star-rating">
                    <span class="popcorn" data-value="1">🍿</span>
                    <span class="popcorn" data-value="2">🍿</span>
                    <span class="popcorn" data-value="3">🍿</span>
                    <span class="popcorn" data-value="4">🍿</span>
                    <span class="popcorn" data-value="5">🍿</span>
                </div>
                <p class="rating-display">No Rating Yet</p>
                <button class="reset-btn">Reset Rating</button>
           `
}

async function loadRatedMovies() {
    const ratedContainer = document.getElementById('rated-container');
    const ratings = JSON.parse(localStorage.getItem('ratings')) || {};

    for (const [id, rating] of Object.entries(ratings)) {
        console.log(`Movie ID: ${id}, Rating: ${rating}`);

        const movieCard = document.createElement('div');
        movieCard.className = 'movie-rating-card';
        movieCard.dataset.id = id; 

        movieCard.innerHTML = CreateMovieRatingCardHTML();

        // Fetch movie details using `id`
        const movie = await TMDB.GetMovieDetails(id);

        const title = movieCard.querySelector('.movie-rating-card-title');
        title.textContent = movie.Title; // Or "hi" for testing

        ratedContainer.appendChild(movieCard);
    }
}



const profileWidget = document.getElementById('profile-widget');
        const dropdownMenu = document.getElementById('dropdown-menu');

        profileWidget.addEventListener('click', (event) => {
            event.stopPropagation(); 
            dropdownMenu.classList.toggle('show');
        });

        window.addEventListener('click', () => {
            if(dropdownMenu.classList.contains('show')) {
                dropdownMenu.classList.remove('show');
            }
        });

        const ratedContainer = document.getElementById('rated-container');
        const unratedContainer = document.getElementById('unrated-container');

        loadRatedMovies();
*/
      

        /*document.querySelectorAll('.movie-rating-card').forEach(card => {
            const stars = card.querySelectorAll('.star-rating .popcorn');
            const movieID = card.getAttribute('data-id');
            const display = card.querySelector('.rating-display');
            const resetBtn = card.querySelector('.reset-btn');

            const savedRating = localStorage.getItem(`rating_${movieID}`);

            if (savedRating) {
                updateStars(stars, savedRating);
                display.textContent = `Rated: ${savedRating}/5`;
                ratedContainer.appendChild(card);
            } else {
                unratedContainer.appendChild(card);
            }

            stars.forEach(star => {
                star.addEventListener('click', () => {
                    const value = star.getAttribute('data-value');
                    localStorage.setItem(`rating_${movieID}`, value);
                    updateStars(stars, value);
                    display.textContent = `Rated: ${value}/5`;
                    ratedContainer.appendChild(card);
                });
            });

            resetBtn.addEventListener('click', () => {
                localStorage.removeItem(`rating_${movieID}`);
                updateStars(stars, 0);
                display.textContent = "No Rating Yet";
                unratedContainer.appendChild(card);
            });
        });*/
/*
        function updateStars(stars, rating) {
            stars.forEach(star => {
                const val = star.getAttribute('data-value');
                if (val <= rating) {
                    star.classList.add('active');
                } else {
                    star.classList.remove('active');
                }
            });
        }       */


function loadJSON(key, fallback) {
                    try {
                        const raw = localStorage.getItem(key);
                        return raw ? JSON.parse(raw) : fallback;
                    } catch (e) {
                        return fallback;
                    }
                }

                // Profile (shared with the community page)
                const currentUser = loadJSON('Movie-User-Profile', {
                    username: "Movie Fan",
                    avatar: "👤"
                });

                document.getElementById('display-username').textContent = currentUser.username;
                document.getElementById('display-avatar').textContent = currentUser.avatar;

                const profileWidget = document.getElementById('profile-widget');
                const dropdownMenu = document.getElementById('dropdown-menu');

                profileWidget.addEventListener('click', (event) => {
                    event.stopPropagation();
                    dropdownMenu.classList.toggle('show');
                });

                window.addEventListener('click', () => {
                    dropdownMenu.classList.remove('show');
                });

                
                // Edit this list to add movies. "genre" should match a community id
                // on the community page (Horror, Action, Mystery).
                const movies = [
                    { id: "movie-123", title: "Superman", genre: "Horror" },
                    { id: "movie-321", title: "Inception", genre: "Mystery" },
                    { id: "movie-231", title: "Dune", genre: "Comedy"}
                ];

                // Ratings storage (one rating per user per movie)
                function ratingKey(movieId) {
                    return `rating_${currentUser.username}_${movieId}`;
                }

                function getRating(movieId) {
                    try {
                        const raw = localStorage.getItem(ratingKey(movieId));
                        const num = Number(raw);
                        return num >= 1 && num <= 5 ? num : 0;
                    } catch (e) {
                        return 0;
                    }
                }

                function setRating(movieId, value) {
                    try {
                        localStorage.setItem(ratingKey(movieId), String(value));
                    } catch (e) {
                        console.error('Could not save rating', e);
                    }
                }

                function clearRating(movieId) {
                    try {
                        localStorage.removeItem(ratingKey(movieId));
                    } catch (e) {
                        console.error('Could not remove rating', e);
                    }
                }

                // Rendering
                const ratedContainer = document.getElementById('rated-container');
                const unratedContainer = document.getElementById('unrated-container');

                function updateStars(stars, rating) {
                    stars.forEach(star => {
                        const val = Number(star.dataset.value);
                        star.classList.toggle('active', val <= rating);
                    });
                }

                function updateSections() {
                    // Show a message when a section is empty
                    [
                        [ratedContainer, 'No rated movies yet'],
                        [unratedContainer, 'No unrated movies left']
                    ].forEach(([container, message]) => {
                        let empty = container.querySelector('.empty-message');
                        const hasCards = container.querySelector('.movie-rating-card');
                        if (!hasCards && !empty) {
                            empty = document.createElement('p');
                            empty.className = 'empty-message';
                            empty.textContent = message;
                            container.appendChild(empty);
                        } else if (hasCards && empty) {
                            empty.remove();
                        }
                    });

                    const count = ratedContainer.querySelectorAll('.movie-rating-card').length;
                    document.getElementById('rated-count-display').textContent = `${count} Rated`;
                }

                function createMovieCard(movie) {
                    const card = document.createElement('div');
                    card.className = 'movie-rating-card';
                    card.dataset.id = movie.id;

                    const title = document.createElement('h1');
                    title.textContent = movie.title;
                    card.appendChild(title);

                    if (movie.genre) {
                        const tag = document.createElement('span');
                        tag.className = 'genre-tag';
                        tag.textContent = movie.genre;
                        card.appendChild(tag);
                    }

                    const starWrap = document.createElement('div');
                    starWrap.className = 'star-rating';
                    const stars = [];
                    for (let i = 1; i <= 5; i++) {
                        const star = document.createElement('button');
                        star.type = 'button';
                        star.className = 'popcorn';
                        star.dataset.value = i;
                        star.textContent = '🍿';
                        star.setAttribute('aria-label', `Rate ${movie.title} ${i} out of 5`);
                        starWrap.appendChild(star);
                        stars.push(star);
                    }
                    card.appendChild(starWrap);

                    const display = document.createElement('p');
                    display.className = 'rating-display';
                    card.appendChild(display);

                    const actions = document.createElement('div');
                    actions.className = 'card-actions';

                    const resetBtn = document.createElement('button');
                    resetBtn.type = 'button';
                    resetBtn.className = 'reset-btn';
                    resetBtn.textContent = 'Reset Rating';
                    actions.appendChild(resetBtn);

                    if (movie.genre) {
                        const discuss = document.createElement('a');
                        discuss.className = 'discuss-link';
                        discuss.href = `communities.html?group=${encodeURIComponent(movie.genre)}`;
                        discuss.textContent = `💬 Discuss in ${movie.genre} Fans`;
                        actions.appendChild(discuss);
                    }
                    card.appendChild(actions);

                    // Initial state
                    const saved = getRating(movie.id);
                    updateStars(stars, saved);
                    if (saved) {
                        display.textContent = `Rated: ${saved}/5`;
                        ratedContainer.appendChild(card);
                    } else {
                        display.textContent = 'No Rating Yet';
                        unratedContainer.appendChild(card);
                    }

                    // Interactions
                    stars.forEach(star => {
                        star.addEventListener('click', () => {
                            const value = Number(star.dataset.value);
                            setRating(movie.id, value);
                            updateStars(stars, value);
                            display.textContent = `Rated: ${value}/5`;
                            ratedContainer.appendChild(card);
                            updateSections();
                        });
                    });

                    resetBtn.addEventListener('click', () => {
                        clearRating(movie.id);
                        updateStars(stars, 0);
                        display.textContent = 'No Rating Yet';
                        unratedContainer.appendChild(card);
                        updateSections();
                    });
                }

                movies.forEach(createMovieCard);
                updateSections();