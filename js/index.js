// ! Variables -----------------------------------

// ------------------------------------Today In Space Section variables------------------------------------
const sidebarBtn = document.getElementById("sidebar-toggle");
const sidebar = document.getElementById("sidebar");
const container = document.getElementById("container");
const showImage = document.querySelector(".show-image");
const apodImage = document.getElementById("apodImage");
const imageDetailsShow = document.getElementById("imageDetails");
const apodLoading = document.getElementById("apod-loading");
const apodError = document.getElementById("apod-error");
const apodDateText = document.getElementById("date-text");
const apodDateInfo = document.getElementById("apod-date-info");
const apodDateDetail = document.getElementById("apod-date-detail");
const dateInput = document.getElementById("apod-date-input");
let apodTitle = document.getElementById("apod-title");
let pictureDate = document.getElementById("pictureDate");
let apodExplanation = document.getElementById("apod-explanation");
let apodMediaType = document.getElementById("apod-media-type");
const navLinks = document.querySelectorAll(".nav-link");
const navbar = document.querySelector("nav");
const appSection = document.querySelectorAll(".app-section");

// ------------------------------------Launches Section variables------------------------------------
const abbrevLaunchProvider = document.getElementById("abbrevLaunchProvider");
const launchName = document.querySelector(".leading-tight");
const placeholderIcon = document.getElementById("placeholderIcon");
let launchImages = document.getElementById("launchImages");
let launchServiceProvider = document.getElementById("launchServiceProvider");
let rocketConfig = document.getElementById("rocketConfig");
let launchDate = document.getElementById("launchDate");
let launchTime = document.getElementById("launchTime");
let launchLocation = document.getElementById("launchLocation");
let launchCountry = document.getElementById("launchCountry");
const launchGrid = document.getElementById("launches-grid");
let missionDetail = document.getElementById("missionDetail");

// ------------------------------------Planets Section variables------------------------------------
const planetsGrid = document.getElementById("planets-grid");
const planetsCards = document.querySelectorAll(".planet-card");
const planetDetailName = document.getElementById("planet-detail-name");
const planetDetailImg = document.getElementById("planet-detail-image");
const planetDetailsDesc = document.getElementById("planet-detail-description");
const planetDiscoveredBy = document.getElementById("planet-discoverer");
const planetDiscoveryDate = document.getElementById("planet-discovery-date");
const planetBodyType = document.getElementById("planet-body-type");
const planetVolume = document.getElementById("planet-volume");
const planetDistance = document.getElementById("planet-distance");
const planetRadius = document.getElementById("planet-radius");
const planetMass = document.getElementById("planet-mass");
const planetDensity = document.getElementById("planet-density");
const planetOrbitalPeriod = document.getElementById("planet-orbital-period");
const planetRotation = document.getElementById("planet-rotation");
const planetMoons = document.getElementById("planet-moons");
const planetGravity = document.getElementById("planet-gravity");
const quickFactsMass = document.getElementById("quick-facts-mass");
const quickFactsGravity = document.getElementById("quick-facts-gravity");
const quickFactsDensity = document.getElementById("quick-facts-density");
const quickFactsAxialTilt = document.getElementById("quick-facts-axial-tilt");
const planetPerihelion = document.getElementById("planet-perihelion");
const planetAphelion = document.getElementById("planet-aphelion");
const planetEccentricity = document.getElementById("planet-eccentricity");
const planetInclination = document.getElementById("planet-inclination");
const planetAxialTilt = document.getElementById("planet-axial-tilt");
const planetTemp = document.getElementById("planet-temp");
const planetEscape = document.getElementById("planet-escape");

// ! Events -----------------------------------

dateInput.addEventListener("change", function (e) {
  const apodDateInput = e.target.closest("#apod-date-input");
  const date = new Date(this.value);
  let selectedDate = e.target.value;
  if (apodDateInput) {
    selectedDate = date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    apodDateText.innerHTML = selectedDate;
  }
});

navLinks.forEach((ele) => {
  ele.addEventListener("click", (e) => {
    navLinks.forEach((active) => {
      active.classList.remove("active");
    });
    e.currentTarget.classList.add("active");

    appSection.forEach((currentSec) => {
      currentSec.classList.add("hidden");
      if (currentSec.dataset.section === e.currentTarget.dataset.section) {
        currentSec.classList.remove("hidden");
      }
    });
  });
});

sidebarBtn.addEventListener("click", () => {
  sidebar.classList.add("sidebar-open");
});

container.addEventListener("click", () => {
  sidebar.classList.remove("sidebar-open");
});

// ! Functions -----------------------------------

// Fetch Data From Tody In Space Section
async function getImgFromTodayInSpace() {
  try {
    loadingDataFromTodayInSpace();
    apodLoading.classList.remove("hidden");
    apodImage.classList.add("hidden");

    const responseImage = await fetch(
      `https://science.nasa.gov/wp-json/wp/v2/apod-basic`,
    );

    if (!responseImage.ok || responseImage.status == 404) {
      apodLoading.classList.add("hidden");
      throw new Error("Failed to fetch Image From NASA");
    }

    const transData = await responseImage.json();

    for (let i = 0; i < transData.length; i++) {
      apodImage.setAttribute("src", `${transData[i].hdurl}`);
      apodDateInfo.textContent = transData[i].date;
      apodTitle.innerHTML = transData[i].title;
      apodExplanation.innerHTML = transData[i].explanation;
      apodMediaType.innerHTML = transData[i].media_type;
      let selectedDate = transData[i].date;
      const date = new Date();
      selectedDate = date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
      apodDateText.innerHTML = selectedDate;
      apodDateDetail.innerHTML = selectedDate;
      pictureDate.innerHTML = selectedDate;
    }
    apodImage.classList.remove("hidden");
  } catch (error) {
    apodError.classList.remove("hidden");
    loadingDataFromTodayInSpace();
    console.log(error);
  } finally {
    apodLoading.classList.add("hidden");
  }
}

// Loading Data From Tody In Space Section
function loadingDataFromTodayInSpace() {
  pictureDate.innerHTML = "Loading...";
  apodImage.classList.add("hidden");
  apodLoading.classList.remove("hidden");
  apodTitle.innerHTML = "Loading...";
  apodDateInfo.innerHTML = "Loading...";
  apodDateDetail.innerHTML = "Loading...";
  apodExplanation.innerHTML = "Loading description...";
}

// Fetch Data From Launches Section
async function getDataFromLaunches() {
  try {
    const response = await fetch(
      `https://lldev.thespacedevs.com/2.3.0/launches/upcoming`,
    );
    const transData = await response.json();
    let cards = "";
    for (let i = 0; i < transData.results.length; i++) {
      launchName.innerHTML = transData.results[i].name;
      abbrevLaunchProvider.innerHTML = transData.results[i].status.abbrev;
      if (!response.ok || response.status === 404) {
        throw new Error("Cannot Fetch The Image From SpaceDevs OpenAPIs!");
      } else {
        launchImages.setAttribute(
          "src",
          `${transData.results[i].image.image_url}`,
        );
      }
      launchServiceProvider.innerHTML =
        transData.results[i].launch_service_provider.name;
      rocketConfig.innerHTML = transData.results[i].rocket.configuration.name;
      let launch_date = transData.results[i].net;
      const date = new Date();
      launch_date = date.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      });
      launchDate.innerHTML = launch_date;
      let launch_time = transData.results[i].net;
      const time = new Date();
      launch_time = time.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "numeric",
        hour12: true,
        timeZone: "UTC",
      });
      var cardDate = transData.results[i].net;
      const card_date = new Date();
      cardDate = card_date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
      var cardTime = (launchTime.innerHTML = launch_time + " " + "UTC");
      launchLocation.innerHTML = transData.results[i].pad.location.name;
      launchCountry.innerHTML = transData.results[i].pad.country.name;
      missionDetail.innerHTML = transData.results[i].mission.description;
      cards += ` <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
                <div class="relative h-48 overflow-hidden bg-slate-900/50">
                    <img src="${transData.results[i].image.image_url}" alt="${transData.results[i].name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" onerror="this.onerror=null; this.src='/images/launch-placeholder.png';">
                    <div class="absolute top-3 right-3">
                        <span class="px-3 py-1 bg-yellow-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
                            ${transData.results[i].status.abbrev}
                        </span>
                    </div>
                </div>
                <div class="p-5">
                    <div class="mb-3">
                        <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                            ${transData.results[i].name}
                        </h4>
                        <p class="text-sm text-slate-400 flex items-center gap-2">
                            <i class="text-xs" data-fa-i2svg=""><svg class="svg-inline--fa fa-building" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="building" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" data-fa-i2svg=""><path fill="currentColor" d="M48 0C21.5 0 0 21.5 0 48V464c0 26.5 21.5 48 48 48h96V432c0-26.5 21.5-48 48-48s48 21.5 48 48v80h96c26.5 0 48-21.5 48-48V48c0-26.5-21.5-48-48-48H48zM64 240c0-8.8 7.2-16 16-16h32c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H80c-8.8 0-16-7.2-16-16V240zm112-16h32c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H176c-8.8 0-16-7.2-16-16V240c0-8.8 7.2-16 16-16zm80 16c0-8.8 7.2-16 16-16h32c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H272c-8.8 0-16-7.2-16-16V240zM80 96h32c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H80c-8.8 0-16-7.2-16-16V112c0-8.8 7.2-16 16-16zm80 16c0-8.8 7.2-16 16-16h32c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H176c-8.8 0-16-7.2-16-16V112zM272 96h32c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H272c-8.8 0-16-7.2-16-16V112c0-8.8 7.2-16 16-16z"></path></svg></i>
                            ${transData.results[i].launch_service_provider.name}
                        </p>
                    </div>
                    
                    <div class="space-y-2 mb-4">
                        <div class="flex items-center gap-2 text-sm">
                            <i class="text-slate-500 w-4" data-fa-i2svg=""><svg class="svg-inline--fa fa-calendar" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="calendar" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M96 32V64H48C21.5 64 0 85.5 0 112v48H448V112c0-26.5-21.5-48-48-48H352V32c0-17.7-14.3-32-32-32s-32 14.3-32 32V64H160V32c0-17.7-14.3-32-32-32S96 14.3 96 32zM448 192H0V464c0 26.5 21.5 48 48 48H400c26.5 0 48-21.5 48-48V192z"></path></svg></i>
                            <span class="text-slate-300">${cardDate}</span>
                        </div>
                        <div class="flex items-center gap-2 text-sm">
                            <i class="text-slate-500 w-4" data-fa-i2svg=""><svg class="svg-inline--fa fa-clock" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="clock" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M256 0a256 256 0 1 1 0 512A256 256 0 1 1 256 0zM232 120V256c0 8 4 15.5 10.7 20l96 64c11 7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2V120c0-13.3-10.7-24-24-24s-24 10.7-24 24z"></path></svg></i>
                            <span class="text-slate-300">${cardTime}</span>
                        </div>
                        <div class="flex items-center gap-2 text-sm">
                            <i class="text-slate-500 w-4" data-fa-i2svg=""><svg class="svg-inline--fa fa-rocket" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="rocket" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M156.6 384.9L125.7 354c-8.5-8.5-11.5-20.8-7.7-32.2c3-8.9 7-20.5 11.8-33.8L24 288c-8.6 0-16.6-4.6-20.9-12.1s-4.2-16.7 .2-24.1l52.5-88.5c13-21.9 36.5-35.3 61.9-35.3l82.3 0c2.4-4 4.8-7.7 7.2-11.3C289.1-4.1 411.1-8.1 483.9 5.3c11.6 2.1 20.6 11.2 22.8 22.8c13.4 72.9 9.3 194.8-111.4 276.7c-3.5 2.4-7.3 4.8-11.3 7.2v82.3c0 25.4-13.4 49-35.3 61.9l-88.5 52.5c-7.4 4.4-16.6 4.5-24.1 .2s-12.1-12.2-12.1-20.9V380.8c-14.1 4.9-26.4 8.9-35.7 11.9c-11.2 3.6-23.4 .5-31.8-7.8zM384 168a40 40 0 1 0 0-80 40 40 0 1 0 0 80z"></path></svg></i>
                            <span class="text-slate-300">${transData.results[i].rocket.configuration.name}</span>
                        </div>
                        <div class="flex items-center gap-2 text-sm">
                            <i class="text-slate-500 w-4" data-fa-i2svg=""><svg class="svg-inline--fa fa-location-dot" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="location-dot" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" data-fa-i2svg=""><path fill="currentColor" d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"></path></svg></i>
                            <span class="text-slate-300 line-clamp-1">${transData.results[i].pad.location.name}</span>
                        </div>
                    </div>
                    
                    <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
                        <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                            Details
                        </button>
                        <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                            <i data-fa-i2svg=""><svg class="svg-inline--fa fa-heart" aria-hidden="true" focusable="false" data-prefix="far" data-icon="heart" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M225.8 468.2l-2.5-2.3L48.1 303.2C17.4 274.7 0 234.7 0 192.8v-3.3c0-70.4 50-130.8 119.2-144C158.6 37.9 198.9 47 231 69.6c9 6.4 17.4 13.8 25 22.3c4.2-4.8 8.7-9.2 13.5-13.3c3.7-3.2 7.5-6.2 11.5-9c0 0 0 0 0 0C313.1 47 353.4 37.9 392.8 45.4C462 58.6 512 119.1 512 189.5v3.3c0 41.9-17.4 81.9-48.1 110.4L288.7 465.9l-2.5 2.3c-8.2 7.6-19 11.9-30.2 11.9s-22-4.2-30.2-11.9zM239.1 145c-.4-.3-.7-.7-1-1.1l-17.8-20c0 0-.1-.1-.1-.1c0 0 0 0 0 0c-23.1-25.9-58-37.7-92-31.2C81.6 101.5 48 142.1 48 189.5v3.3c0 28.5 11.9 55.8 32.8 75.2L256 430.7 431.2 268c20.9-19.4 32.8-46.7 32.8-75.2v-3.3c0-47.3-33.6-88-80.1-96.9c-34-6.5-69 5.4-92 31.2c0 0 0 0-.1 .1s0 0-.1 .1l-17.8 20c-.3 .4-.7 .7-1 1.1c-4.5 4.5-10.6 7-16.9 7s-12.4-2.5-16.9-7z"></path></svg></i>
                        </button>
                    </div>
                </div>
            </div>`;
    }
    launchGrid.innerHTML = cards;
  } catch (error) {
    launchImages.classList.add("hidden");
    placeholderIcon.classList.remove("hidden");
    console.log(error);
  }
}

// Fetch Data From Planets Section
async function getDataFromPlanets() {
  const responseData = await fetch(
    `https://solar-system-opendata-proxy.vercel.app/api/planets`,
  );

  const transData = await responseData.json();
  planetsGrid.addEventListener("click", (e) => {
    const planetCard = e.target.closest(".planet-card");
    if (planetCard) {
      let planet_id = planetCard.dataset.planetId;
      planetDetailImg.setAttribute("src", `${e.target.src}`);
      planetDetailName.innerText = e.target.alt;
      for (let i = 0; i < transData.bodies.length; i++) {
        if (planet_id === transData.bodies[i].id) {
          planetDetailsDesc.innerText = transData.bodies[i].description;
          planetDiscoveredBy.innerText =
            transData.bodies[i].discoveredBy || "Known since antiquity";
          planetDiscoveryDate.innerText =
            transData.bodies[i].discoveryDate || "Ancient times";
          planetBodyType.innerText = transData.bodies[i].bodyType;
          planetVolume.innerText = `${transData.bodies[i].vol.volValue} × 10^${transData.bodies[i].vol.volExponent}`;
          planetDistance.innerText =
            (transData.bodies[i].semimajorAxis / 1000000).toFixed(1) +
            "M" +
            " " +
            "km";
          planetRadius.innerText =
            transData.bodies[i].meanRadius.toFixed(0) + " " + "km";
          planetMass.innerText = `${transData.bodies[i].mass.massValue} × 10^${transData.bodies[i].mass.massExponent} kg`;
          quickFactsMass.innerText = `${transData.bodies[i].mass.massValue} × 10^${transData.bodies[i].mass.massExponent} kg`;
          planetDensity.innerText =
            transData.bodies[i].density.toFixed(2) + " " + "g/cm³";
          quickFactsDensity.innerText =
            transData.bodies[i].density.toFixed(2) + " " + "g/cm³";
          planetOrbitalPeriod.innerText =
            transData.bodies[i].sideralOrbit.toFixed(2) + " " + "days";
          planetRotation.innerText =
            transData.bodies[i].sideralRotation.toFixed(2) + " " + "hours";
          if (transData.bodies[i].moons !== null) {
            planetMoons.innerText = transData.bodies[i].moons.length;
          } else {
            planetMoons.innerText = 0;
          }
          planetGravity.innerText =
            transData.bodies[i].gravity.toFixed(2) + " " + "m/s²";
          quickFactsGravity.innerText =
            transData.bodies[i].gravity.toFixed(2) + " " + "m/s²";
          quickFactsAxialTilt.innerText = transData.bodies[i].axialTilt + "°";
          planetPerihelion.innerText =
            (transData.bodies[i].perihelion / 1000000).toFixed(1) +
            "M" +
            " " +
            "km";
          planetAphelion.innerText =
            (transData.bodies[i].perihelion / 1000000).toFixed(1) +
            "M" +
            " " +
            "km";
          planetEccentricity.innerText = transData.bodies[i].eccentricity;
          if (transData.bodies[i].inclination + "°" === 0) {
            planetInclination.innerText = "N/A";
          } else {
            planetInclination.innerText =
              transData.bodies[i].inclination.toFixed(2) + "°";
          }
          planetAxialTilt.innerText = transData.bodies[i].axialTilt + "°";
          planetTemp.innerText = transData.bodies[i].avgTemp + "°";
          planetEscape.innerText =
            (transData.bodies[i].escape / 1000).toFixed(2) + " " + "km/s";
        }
      }
    }
  });
  planetDetailImg.setAttribute("src", "./images/earth.png");
}

getImgFromTodayInSpace();
getDataFromLaunches();
getDataFromPlanets();
