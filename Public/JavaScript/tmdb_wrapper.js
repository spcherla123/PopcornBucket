export const API_KEY = 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkYmY5Y2FmYmI5MTUyMzFhOTg2NzNiNTFjMWFiOGNiOSIsIm5iZiI6MTc4OTE1NzExNC40NDcsInN1YiI6IjZhYTQ1ZWZhYTMxMTgwMjQyOTRhNzExNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.vTJRr7cGCmpWcjMyzwUioJXnkJxtxyTOyzHO5Q-6R6w'
export const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

/** 
    Utility for creating the url for an image
*/
export function GetImageUrl(InPath, InSize = 'w500') {
    if (InPath) {
        return `${IMAGE_BASE_URL}/${InSize}${InPath}`;
    }

    return '';
}

const OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkYmY5Y2FmYmI5MTUyMzFhOTg2NzNiNTFjMWFiOGNiOSIsIm5iZiI6MTc4OTE1NzExNC40NDcsInN1YiI6IjZhYTQ1ZWZhYTMxMTgwMjQyOTRhNzExNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.vTJRr7cGCmpWcjMyzwUioJXnkJxtxyTOyzHO5Q-6R6w'
  }
};

/** 
    Authenticate API key
*/
export function Authenticate() 
{
     fetch(`${BASE_URL}/authentication`, OPTIONS)
    .then(res => res.json())
    .then(res => console.log(res))
    .catch(err => console.error(err));
}

export async function GetMovieDetails(InMovieID) {
    try {
        const detailsUrl = `${BASE_URL}/movie/${InMovieID}?language=en-US`;
        const response = await fetch(detailsUrl, OPTIONS);

        const item = await response.json();

        return {
           ID: item.id,
           Title: item.title,
           PosterPath: item.poster_path,
           BackdropPath: item.backdrop_path,
           Runtime: item.runtime,
           Tagline: item.tagline,
           Overview: item.overview,
           ReleaseDate: item.release_date,
           TMDBRating: item.vote_average.toFixed(1),
        };
    } catch (error) {
        console.error("Oops! Couldn't load the popular movies:", error);
    }
}

export async function GetShowDetails(InTVShowID) {
    try {
        const detailsUrl = `${BASE_URL}/tv/${InTVShowID}?language=en-US`;
        const response = await fetch(detailsUrl, OPTIONS);

        const item = await response.json();

        return {
           ID: item.id,
           Name: item.name,
           PosterPath: item.poster_path,
           BackdropPath: item.backdrop_path,
           NumberOfSeasons: item.seasons.length,
           Tagline: item.tagline,
           Overview: item.overview,
           FirstAirDate: item.first_air_date,
           TMDBRating: item.vote_average.toFixed(1),
           Seasons: item.seasons.map(seasonItem => ({
                        ID: seasonItem.id,
                        Name: seasonItem.name,
                        SeasonNumber: seasonItem.season_number,
                        Overview: seasonItem.overview,
                        PosterPath: seasonItem.poster_path,
                        EpisodeCount: seasonItem.episode_count,
                        AirDate: seasonItem.air_date,
                        TMDBRating: seasonItem.vote_average.toFixed(1)
                    }))
        };

    } catch (error) {
        console.error("Oops! Couldn't load TV:", error);
    }
}

export async function GetSeasonDetails(InShowID, InSeasonNumber) {
    try {
        const detailsUrl = `${BASE_URL}/tv/${InShowID}/season/${InSeasonNumber}`;
        const response = await fetch(detailsUrl, OPTIONS);

        const item = await response.json();

        return {
            ID: item.id,
            Name: item.name,
            SeasonNumber: item.season_number,
            Overview: item.overview,
            PosterPath: item.poster_path,
            EpisodeCount: item.episodes.length,
            AirDate: item.air_date,
            TMDBRating: item.vote_average.toFixed(1),
            Episodes: item.episodes.map(episodeItem => ({
                        ID: episodeItem.id,
                        Name: episodeItem.name,
                        EpisodeNumber: episodeItem.episode_number,
                        SeasonNumber: episodeItem.season_number,
                        ShowID: episodeItem.show_id,
                        Overview: episodeItem.overview,
                        StillPath: episodeItem.still_path,
                        AirDate: episodeItem.air_date,
                        TMDBRating: episodeItem.vote_average.toFixed(1)
                    }))

        };

    } catch (error) {
        console.error("Oops! Couldn't load TV:", error);
    }
}

function GetGenderFromNumber(InNumber) {
    switch(InNumber) {
        case 0: return "Not set / not specified"; 
        case 1: return "Female";
        case 2: return "Male";
        case 3: return "Non-binary";
    }
}


export async function GetPersonDetails(InPersonID) {
    try {
        const detailsUrl = `${BASE_URL}/person/${InPersonID}?language=en-US`;
        const response = await fetch(detailsUrl, OPTIONS);

        const item = await response.json();

        return {
           ID: item.id,
           Name: item.name,
           AlsoKnownAs: item.also_known_as,
           ProfilePath: item.profile_path,
           Biography: item.biography,
           Birthday: item.birthday,
           Deathday: item.deathday,
           Gender: GetGenderFromNumber(item.gender),
           PlaceOfBirth: item.place_of_birth,
           KnownForDepartment: item.known_for_department
        
        };

    } catch (error) {
        console.error("Error! Couldn't load person details:", error);
    }
}

export async function GetEpisodeDetails(InShowID, InSeasonNumber, InEpisodeNumber) {
    try {
        const detailsUrl = `${BASE_URL}/tv/${InShowID}/season/${InSeasonNumber}/episode/${InEpisodeNumber}?language=en-US`;
        const response = await fetch(detailsUrl, OPTIONS);

        const item = await response.json();

        return {
            ID: item.id,
            Name: item.name,
            EpisodeNumber: item.episode_number,
            SeasonNumber: item.season_number,
            ShowID: item.show_id,
            Overview: item.overview,
            StillPath: item.still_path,
            AirDate: item.air_date,
            TMDBRating: item.vote_average.toFixed(1),
            Runtime: item.runtime
        };

    } catch (error) {
        console.error("Oops! Couldn't load TV:", error);
    }
}

export async function GetMoviesBySearch(InSearch, InPage = 1, InAdultIncluded = true) {
    try {
        const url = `${BASE_URL}/search/movie?query=${InSearch}&include_adult=${InAdultIncluded}&language=en-US&page=${InPage}`; 
        const response = await fetch(url, OPTIONS)
        const data = await response.json();

       /* const result = data.results.map(item => ({
           ID: item.id,
           Title: item.title,
           PosterPath: item.poster_path
        }));*/

        return data;
     } catch (error) {
        console.error("Oops! Couldn't load the movies by search:", error);
     }
}

export async function GetPersonBySearch(InSearch, InAdultIncluded = true) {
    try {
        const url = `${BASE_URL}/search/person?query=${InSearch}&include_adult=${InAdultIncluded}&language=en-US&page=1`; 
        const response = await fetch(url, OPTIONS)
        const data = await response.json();

        return data;
     } catch (error) {
        console.error("Oops! Couldn't load the movies by search:", error);
     }
    }

export async function GetShowsBySearch(InSearch, InYear = -1, InFirstAirDate = -1, InAdultIncluded = true) {
    try {

        let searchStr = `${BASE_URL}/search/tv?query=${InSearch}`;

        if(InFirstAirDate >= 1000 && InFirstAirDate <= 9999) {
            searchStr += `&first_air_date_year=${InFirstAirDate}`;
        }

        searchStr += `&include_adult=${InAdultIncluded}`;
        
        searchStr += `&language=en-US&page=1`;

        if(InYear >= 1000 && InYear <= 9999) {
            searchStr + `&year=${InYear}`;
        }

        console.info(searchStr);

        const url = searchStr;
        const response = await fetch(url, OPTIONS)
        const data = await response.json();

        return data;

     
     } catch (error) {
        console.error("Oops! Couldn't load the movies by search:", error);
     }
}


export async function GetVideosByMovie(InMovieID) {
    try {
        const url = `${BASE_URL}/movie/${InMovieID}/videos`; 
        const response = await fetch(url, OPTIONS)
        const data = await response.json();


        return data.results;
     } catch (error) {
        console.error("Oops! Couldn't load the movies by search:", error);
     }
}

export async function GetVideosByShow(InTVShowID) {
    try {
        const url = `${BASE_URL}/tv/${InTVShowID}/videos`; 
        const response = await fetch(url, OPTIONS)
        const data = await response.json();

        return data.results;
     } catch (error) {
        console.error("Oops! Couldn't load the movies by search:", error);
     }
}

export async function GetVideosBySeason(InTVShowID, InSeasonNumber) {
    try {
        const url = `${BASE_URL}/tv/${InTVShowID}/season/${InSeasonNumber}/videos`; 
        const response = await fetch(url, OPTIONS)
        const data = await response.json();

        return data.results;
     } catch (error) {
        console.error("Oops! Couldn't load the movies by search:", error);
     }
}

export async function GetVideosByEpisode(InTVShowID, InSeasonNumber, InEpisodeNumber) {
    try {
        const url = `${BASE_URL}/tv/${InTVShowID}/season/${InSeasonNumber}/episode/${InEpisodeNumber}/videos`; 
        const response = await fetch(url, OPTIONS)
        const data = await response.json();

        return data.results;
     } catch (error) {
        console.error("Oops! Couldn't load the movies by search:", error);
     }
}

export async function GetTrendingAll() {
    try {
        const response = await fetch(`${BASE_URL}/trending/all/day?language=en-US`, OPTIONS);
        const data = await response.json();
        
        const result = data.results.map(item => ({
            MediaType: item.media_type,
            ID: item.id,
            TitleOrName: item.title ? item.title : item.name,
            PosterPath: item.poster_path,
            BackdropPath: item.backdrop_path
        }));

        return result;
    } catch (error) {
        console.error("Oops! Couldn't load the popular movies:", error);
    }
}

export async function GetPopularMovies() {
    try {
        const response = await fetch(`${BASE_URL}/movie/popular?language=en-US&page=1`, OPTIONS);
        const data = await response.json();

        const result = data.results.map(item => ({
           ID: item.id,
           Title: item.title,
           PosterPath: item.poster_path
        }));

        return result;
       
    } catch (error) {
        console.error("Oops! Couldn't load the popular movies:", error);
    }
}

export async function GetCreditsByMovie(InMovieID) 
{
    try {
        const url = `${BASE_URL}/movie/${InMovieID}/credits?language=en-US`; 
        const response = await fetch(url, OPTIONS);
        const data = await response.json();

        const result = {
            
            Crew: data.crew.map(item => ({
                Name: item.name,
                Job: item.job,
                KnownForDepartment: item.known_for_department,
                ProfilePath: item.profile_path
            })),

            Cast: data.cast.map(item => ({
                IsAdult: item.adult,
                Gender: item.gender,
                ID: item.id,
                Name: item.name,
                Character: item.character,
                ProfilePath: item.profile_path
            })),
        };

        return result;
       
    } catch (error) {
        console.error("Oops! Couldn't load the popular movies:", error);
    }
}

export async function GetCreditsByShow(InTVShowID) 
{
    try {
        const url = `${BASE_URL}/tv/${InTVShowID}/credits`; 
        const response = await fetch(url, OPTIONS);
        const data = await response.json();

        const result = {
            
            Crew: data.crew.map(item => ({
                Name: item.name,
                Job: item.job,
                KnownForDepartment: item.known_for_department,
                ProfilePath: item.profile_path
            })),

            Cast: data.cast.map(item => ({
                IsAdult: item.adult,
                Gender: item.gender,
                ID: item.id,
                Name: item.name,
                Character: item.character,
                ProfilePath: item.profile_path
            })),
        };

        return result;
       
    } catch (error) {
        console.error("Oops! Couldn't load the popular movies:", error);
    }
}

export async function GetCreditsBySeason(InTVShowID, InSeasonNumber) 
{
    try {
        const url = `${BASE_URL}/tv/${InTVShowID}/season/${InSeasonNumber}/credits?language=en-US`; 
        const response = await fetch(url, OPTIONS);
        const data = await response.json();

        const result = {
            
            Crew: data.crew.map(item => ({
                Name: item.name,
                Job: item.job,
                KnownForDepartment: item.known_for_department,
                ProfilePath: item.profile_path
            })),

            Cast: data.cast.map(item => ({
                IsAdult: item.adult,
                Gender: item.gender,
                ID: item.id,
                Name: item.name,
                Character: item.character,
                ProfilePath: item.profile_path
            })),
        };

        return result;
       
    } catch (error) {
        console.error("Oops! Couldn't load the popular movies:", error);
    }
}

export async function GetCreditsByEpisode(InTVShowID, InSeasonNumber, InEpisodeNumber) 
{
    try {
        const url = `${BASE_URL}/tv/${InTVShowID}/season/${InSeasonNumber}/episode/${InEpisodeNumber}/credits?language=en-US`; 
        const response = await fetch(url, OPTIONS);
        const data = await response.json();

        const result = {
            
            Crew: data.crew.map(item => ({
                Name: item.name,
                Job: item.job,
                KnownForDepartment: item.known_for_department,
                ProfilePath: item.profile_path
            })),

            Cast: data.cast.map(item => ({
                IsAdult: item.adult,
                Gender: item.gender,
                ID: item.id,
                Name: item.name,
                Character: item.character,
                ProfilePath: item.profile_path
            })),

            GuestStars: data.guest_stars.map(item => ({
                IsAdult: item.adult,
                Gender: item.gender,
                ID: item.id,
                Name: item.name,
                Character: item.character,
                ProfilePath: item.profile_path
            }))
        };

        return result;
       
    } catch (error) {
        console.error("Oops! Couldn't load the popular movies:", error);
    }
}

export async function GetImagesForEpisode(InTVShowID, InSeasonNumber, InEpisodeNumber) 
{
    try {

        const url = `${BASE_URL}/tv/${InTVShowID}/season/${InSeasonNumber}/episode/${InEpisodeNumber}/images`; 
        const response = await fetch(url, OPTIONS);
        const data = await response.json();

        const result = data.stills.map(item => ({
                AspectRatio: item.aspect_ratio,
                Height: item.height,
                Width: item.width,
                FilePath: item.file_path
            }));


        return result;
       
    } catch (error) {
        console.error("Oops! Couldn't load the popular movies:", error);
    }
}

export async function GetImagesForSeason(InTVShowID, InSeasonNumber) 
{
    try {

        const url = `${BASE_URL}/tv/${InTVShowID}/season/${InSeasonNumber}/images`; 
        const response = await fetch(url, OPTIONS);
        const data = await response.json();

        const result = data.posters.map(item => ({
                AspectRatio: item.aspect_ratio,
                Height: item.height,
                Width: item.width,
                FilePath: item.file_path
            }));


        return result;
       
    } catch (error) {
        console.error("Oops! Couldn't load the popular movies:", error);
    }
}

export async function GetImagesForShow(InTVShowID) 
{
    try {

        const url = `${BASE_URL}/tv/${InTVShowID}/images`; 
        const response = await fetch(url, OPTIONS);
        const data = await response.json();

        const result = { 
            Backdrops: data.backdrops.map(item => ({
                AspectRatio: item.aspect_ratio,
                Height: item.height,
                Width: item.width,
                FilePath: item.file_path
            })),

            Posters: data.posters.map(item => ({
                AspectRatio: item.aspect_ratio,
                Height: item.height,
                Width: item.width,
                FilePath: item.file_path
            })),

            Logos: data.logos.map(item => ({
                AspectRatio: item.aspect_ratio,
                Height: item.height,
                Width: item.width,
                FilePath: item.file_path
            }))
        }


        return result;
       
    } catch (error) {
        console.error("Oops! Couldn't load the popular movies:", error);
    }
}

export async function GetImagesForMovie(InMovieID) 
{
    try {

        const url = `${BASE_URL}/movie/${InMovieID}/images`; 
        const response = await fetch(url, OPTIONS);
        const data = await response.json();

        const result = { 
            Backdrops: data.backdrops.map(item => ({
                AspectRatio: item.aspect_ratio,
                Height: item.height,
                Width: item.width,
                FilePath: item.file_path
            })),

            Posters: data.posters.map(item => ({
                AspectRatio: item.aspect_ratio,
                Height: item.height,
                Width: item.width,
                FilePath: item.file_path
            })),

            Logos: data.logos.map(item => ({
                AspectRatio: item.aspect_ratio,
                Height: item.height,
                Width: item.width,
                FilePath: item.file_path
            }))
        }

        return result;
       
    } catch (error) {
        console.error("Oops! Couldn't load the popular movies:", error);
    }
}