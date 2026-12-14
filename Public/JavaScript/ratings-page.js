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

function CreateMovieRatingCardHTML() {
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