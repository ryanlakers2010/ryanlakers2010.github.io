
const games = [
  {
    title: "The Legend of Zelda: Tears of the Kingdom",
    genre: "Adventure",
    platform: "Nintendo",
    status: "Completed",
    rating: 10,
    year: 2023,
  
  },
  {
    title: "Elden Ring",
    genre: "RPG",
    platform: "PlayStation",
    status: "Playing",
    rating: 10,
    year: 2022,
    
  },
  {
    title: "Star Wars Battlefront 2",
    genre: "Shooter and RPG",
    platform: "PC, Xbox One, PS4",
    status: "Playing",
    rating: 10,
    year: 2017,
    
  },
  {
    title: "Call of Duty: Black Ops 2"
    genre: "shooter"
    platform: "Xbox 360, PS2"
    status: "backlog"
    year "2012"
    
  },
  {
    title: "Halo Infinite",
    genre: "Shooter",
    platform: "Xbox",
    status: "Backlog",
    rating: 8,
    year: 2021,
  
  },

    {
      title: "NBA 2k26"
      genre: "Sports"
      platform: "xbox one, ps4, and Ninento Switch"
      status: "playing"
      rating: "10"
      year: "2025"
  {
    title: "Red Dead Redemption 2",
    genre: "Action",
    platform: "Xbox",
    status: "Completed",
    rating: 10,
    year: 2018,
  }
];

const genres = ["Action", "Adventure", "RPG", "Shooter", "Sports"];

const platforms = [
  "PlayStation",
  "Xbox",
  "Nintendo Switch",
  "Xbox 360".
  "Xbox",
];

const container = document.getElementById(
  "game-grid-container"
);

function createFilters() {
  document.getElementById("genre-filters").innerHTML =
    genres.map(genre => `
      <div class="filter-option">
        <label>
          <input type="checkbox" name="genre" value="${genre}">
          ${genre}
        </label>
      </div>
    `).join("");

  document.getElementById("platform-filters").innerHTML =
    platforms.map(platform => `
      <div class="filter-option">
        <label>
          <input type="checkbox" name="platform" value="${platform}">
          ${platform}
        </label>
      </div>
    `).join("");
}

function renderGames() {
  const search = document.getElementById("search")
    .value.toLowerCase();

  const status = document.querySelector(
    'input[name="status"]:checked'
  ).value;

  const selectedGenres = [
    ...document.querySelectorAll(
      'input[name="genre"]:checked'
    )
  ].map(input => input.value);

  const selectedPlatforms = [
    ...document.querySelectorAll(
      'input[name="platform"]:checked'
    )
  ].map(input => input.value);

  let filtered = games.filter(game => {
    return (
      game.title.toLowerCase().includes(search) &&
      (status === "all" || game.status === status) &&
      (
        selectedGenres.length === 0 ||
        selectedGenres.includes(game.genre)
      ) &&
      (
        selectedPlatforms.length === 0 ||
        selectedPlatforms.includes(game.platform)
      )
    );
  });

  const sort = document.getElementById("sort").value;

  if (sort === "title") {
    filtered.sort((a, b) =>
      a.title.localeCompare(b.title)
    );
  } else if (sort === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else {
    filtered.sort((a, b) => b.year - a.year);
  }

  container.innerHTML = "";

  if (filtered.length === 0) {
    container.innerHTML = `
      <p class="empty">
        No games found. Try changing your filters!
      </p>
    `;
  }

  filtered.forEach(game => {
    container.innerHTML += `
      <article class="game-card">
        <div class="game-image">${game.icon}</div>

        <div class="game-info">
          <h3>${game.title}</h3>

          <p>${game.genre} • ${game.platform}</p>

          <p>Released: ${game.year}</p>

          <div class="rating">
            ⭐ ${game.rating}/10
          </div>

          <span class="status ${game.status.toLowerCase()}">
            ${game.status}
          </span>
        </div>
      </article>
    `;
  });



// Start website

createFilters();
renderGames();
