// script.js

document.addEventListener("DOMContentLoaded", function () {
    // Add event listener to button
    document.querySelector("button").addEventListener("click", searchMovie);
});

async function searchMovie() {
    console.log("Movie App JS Loaded!");

    const movieName = document.getElementById("searchInput").value.trim();
    if (!movieName) {
        alert("Please enter a movie name!");
        return;
    }

    const apiKey = '4f4de38e';  // ✅ Replace this with your actual OMDb API key
    const url = `https://www.omdbapi.com/?t=${encodeURIComponent(movieName)}&apikey=${apiKey}`;

    try {
        const res = await fetch(url);
        const data = await res.json();

        const movieDetails = document.getElementById("movieDetails");

        if (data.Response === "True") {
            movieDetails.innerHTML = `
                <h2>${data.Title} (${data.Year})</h2>
                <img src="${data.Poster !== "N/A" ? data.Poster : ""}" alt="Movie Poster" />
                <p><strong>Genre:</strong> ${data.Genre}</p>
                <p><strong>Director:</strong> ${data.Director}</p>
                <p><strong>Actors:</strong> ${data.Actors}</p>
                <p><strong>Plot:</strong> ${data.Plot}</p>
                <p><strong>IMDB Rating:</strong> ${data.imdbRating}</p>
            `;
        } else {
            movieDetails.innerHTML = `<p>Movie not found. Please try another title.</p>`;
        }
    } catch (error) {
        console.error("Error fetching data:", error);
        alert("Something went wrong. Please try again later.");
    }
}
