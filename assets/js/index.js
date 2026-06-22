
var todayInSpace = document.getElementById("today-in-space")
var planets = document.getElementById("planets");
var launches = document.getElementById("launches");
var apodDate = document.getElementById("apod-date");
var apodImage = document.getElementById("apod-image");
var apodLoading = document.getElementById("apod-loading");
var apoddateinput = document.getElementById("apod-date-input");
var apoddatedetail = document.getElementById("apod-date-detail");
var apodtitle = document.getElementById("apod-title");
var apodexplanation = document.getElementById("apod-explanation");
var apodcopyright = document.getElementById("apod-copyright");
var apoddateinfo = document.getElementById("apod-date-info");
var todayapodbtn = document.getElementById("today-apod-btn");
var loaddatebtn = document.getElementById("load-date-btn");
var launchegrid = document.getElementById("launches-grid");
var viewFullResolution = document.getElementById("viewFullResolution");
var navLinks = document.querySelectorAll("nav a");
const apiKey = "nXyV3UcxM4SDBf3spI92luZYRgu7OxebxgBof8LD";
const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
];
const planetColor = {
    mercury: "#eab308",
    venus: "#f97316",
    earth: "#3b82f6",
    mars: "#ef4444",
    jupiter: "#fb923c",
    saturn: "#facc15",
    uranus: "#06b6d4",
    neptune: "#2563eb"
};
const typeStyles = {
    "Terrestrial": { bg: "#8B4F32", text: "#fca5a5" },
    "Gas Giant": { bg: "#a855f780", text: "#c084fc" },
    "Ice Giant": { bg: "#3b82f680", text: "#60a5fa" }
};

const planetStaticImages = {
    mercury: "./assets/images/mercury.png",
    venus: "./assets/images/venus.png",
    earth: "./assets/images/earth.png",
    mars: "./assets/images/mars.png",
    jupiter: "./assets/images/jupiter.png",
    saturn: "./assets/images/saturn.png",
    uranus: "./assets/images/uranus.png",
    neptune: "./assets/images/neptune.png"
};
const currentYear = new Date().getFullYear();
const currentMonth = new Date().getMonth() + 1;
const currentDay = new Date().getDate();
const sectionHandlers = {
    "today-in-space": handlinkTodayInSpace,
    "planets": handlelinkPlants,
    "launches": handlelinkLaunches,
};
var featuredlaunchHolder = document.getElementById("featured-launch");
var statusAbbrevColors = {
    Go: "green",
    Success: "green",
    TBD: "yellow",
    Hold: "red",
    TBC: "yellow"

}
var loadinglaunchesgrid = document.getElementById("loading-launches-grid");
var planetsgrid = document.getElementById("planets-grid");
var choosenPlanet = document.getElementById("choosenPlanet");


window.addEventListener("load", () => {
    handlinkTodayInSpace();
    loadingtodayInSpace();
    settodayInSpace();

});
navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        sectionHandlers[link.getAttribute("data-section")]?.();
    });

});
apoddateinput.addEventListener("input", () => {
    const inputDate = apoddateinput.value.split("-");
    var currentMonthName = monthNames[parseInt(inputDate[1], 10) - 1];
    updateInputDate(currentMonthName.slice(0, 3), apoddateinput.value.split("-")[2], apoddateinput.value.split("-")[0]);


});


loaddatebtn.addEventListener("click", () => {
    var searchDate = apoddateinput.value;
    loadingtodayInSpace();
    setsearchdayInSpace(searchDate);

});
todayapodbtn.addEventListener("click", () => {
    console.log("we are in today ");
    searchDate = `${currentYear}-${String(currentMonth).padStart(2, "0")}-${currentDay}`;
    apoddateinput.value = searchDate;
    updateInputDate(monthNames[currentMonth].slice(0, 3), currentDay, currentYear);
    setsearchdayInSpace(searchDate);
});


function settodayInSpace() {
    const todayInSpaceApi = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}`;
    showdayInSpace(todayInSpaceApi);
}
function setSpecficdayInSpace(choosenDate) {
    const dayInSpaceApi = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${choosenDate}`;
    showdayInSpace(dayInSpaceApi);
}
function setsearchdayInSpace(searchDate) {
    const dayInSpaceApi = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${searchDate}`;
    showdayInSpace(dayInSpaceApi);
}
async function showdayInSpace(apiAddress) {
    let response;
    apodDate.innerHTML = "Astronomy Picture of the Day - Loading...";
    imageLoadHandel();
    try {
        response = await fetch(`${apiAddress}`);
        if (response.ok) {
            const result = await response.json();
            var currentMonthName = monthNames[parseInt(result.date.split("-")[1], 10) - 1];
            apodDate.innerHTML = `Astronomy Picture of the Day - ${currentMonthName} ${result.date.split("-")[2]}, ${result.date.split("-")[0]}`
            imageAppearHandel();
            apodImage.setAttribute("src", `${result.url}`)
            apodtitle.innerHTML = result.title;
            apodexplanation.innerHTML = result.explanation;
            copyrightToggle();
            apodcopyright.innerHTML = ` &copy; ${result.copyright ? result.copyright : copyrightToggle()}`;
            apoddateinfo.innerHTML = `${currentMonthName} ${result.date.split("-")[2]}, ${result.date.split("-")[0]}`;
            apoddatedetail.innerHTML = `${currentMonthName} ${result.date.split("-")[2]}, ${result.date.split("-")[0]}`;
            viewFullResolution.addEventListener("click", () => {
                window.open(result.hdurl);
            });


        }
        else if (!response.ok) {
            loadingtodayInSpace();
            faildUrlHandle();
        }

    } catch (error) {
        const p = document.createElement("p");
        p.className = "text-slate-500 text-sm mt-2";
        p.textContent = error.message;
        apodLoading.append(p);
    }

}
function loadingtodayInSpace() {
    apodLoading.firstElementChild.classList = "fas fa-spinner fa-spin text-4xl text-blue-400 mb-4";
    apoddateinput.setAttribute("value", `${currentYear}-${String(currentMonth).padStart(2, "0")}-${currentDay}`);
    updateInputDate(monthNames[currentMonth].slice(0, 3), currentDay, currentYear);
    apodtitle.innerHTML = "Loading...";
    apodexplanation.innerHTML = "Loading description...";
    apoddatedetail.innerHTML = "Loading...";
    apoddateinfo.innerHTML = "Loading...";
    copyrightToggle();

}
function updateInputDate(month, day, year) {
    apoddateinput.nextElementSibling.innerHTML = `${month} ${day}, ${year}`;
}
function copyrightToggle() {
    apodcopyright.classList.toggle("hidden");
}
function imageLoadHandel() {
    apodImage.classList.add("hidden");
    apodLoading.classList.remove("hidden");
}
function imageAppearHandel() {
    apodImage.classList.remove("hidden");
    apodLoading.classList.add("hidden");
}

function faildUrlHandle() {
    const p = document.createElement("p");
    p.className = "text-slate-500 text-sm mt-2";
    p.textContent = "Please try again later";
    const errorIcon = document.createElement("i");
    errorIcon.className =
        "fas fa-triangle-exclamation text-4xl text-red-400 mb-4";
    apodLoading.firstElementChild.replaceWith(errorIcon);
    apodLoading.lastElementChild.innerHTML = "Failed to load today's image";
    apodLoading.append(p);

}
function handlinkTodayInSpace() {
    todayInSpace.classList.remove("hidden");
    planets.classList.add("hidden");
    launches.classList.add("hidden");
    nonactiveLinks();
    navLinks[0].classList = "nav-link flex items-center space-x-3 px-3 py-2.5 bg-blue-500/10 text-blue-400 rounded-lg font-medium transition-colors";

}
function handlelinkLaunches() {
    todayInSpace.classList.add("hidden");
    planets.classList.add("hidden");
    launches.classList.remove("hidden");
    nonactiveLinks();
    navLinks[1].classList = "nav-link flex items-center space-x-3 px-3 py-2.5 bg-blue-500/10 text-blue-400 rounded-lg font-medium transition-colors";
    showFeaturedLaunches();
    loadingLaunchegrid();
    showLaunches();

}
function handlelinkPlants() {
    todayInSpace.classList.add("hidden");
    planets.classList.remove("hidden");
    launches.classList.add("hidden");
    nonactiveLinks();
    navLinks[2].classList = "nav-link flex items-center space-x-3 px-3 py-2.5 bg-blue-500/10 text-blue-400 rounded-lg font-medium transition-colors";
    showPlanets();
}
function nonactiveLinks() {
    navLinks.forEach((link) => {
        link.classList = "nav-link flex items-center space-x-3 px-3 py-2.5 text-slate-300 hover:bg-slate-800 rounded-lg font-medium transition-colors";
    });
}
function loadingLaunchegrid() {
    loadinglaunchesgrid.classList.remove("hidden");
}
async function showLaunches() {
    let response = await fetch(`https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10`);
    let ContainerOfData = "";

    try {
        if (response.ok) {
            const launchesData = await response.json();
            loadinglaunchesgrid.classList.add("hidden");
            for (let i = 1; i < launchesData.results.length; i++) {
                const launch_service_provider = launchesData.results[i].launch_service_provider.name;
                const rocketName = launchesData.results[i].rocket.configuration.name;
                const location = launchesData.results[i].pad.location.name;
                const country = launchesData.results[i].pad.location.country.name;
                const description = launchesData.results[i].mission.description;
                const status = launchesData.results[i].status.abbrev;
                const launchDate = new Date(launchesData.results[i].net);
                const currentDate = new Date();
                const formattedLaunchDate = launchDate.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric"
                });
                const formattedLaunchTime = launchDate.toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    timeZone: "UTC"
                }) + " UTC";

                ContainerOfData +=
                    `
                    <div
                class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
                <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
                 <img src="${launchesData.results[i].image?.image_url}" alt="${launchesData.results[i].name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" onerror="this.onerror=null; this.src='./assets/images/launch-placeholder.png';">
                  <div class="absolute top-3 right-3">
                    <span class="px-3 py-1 bg-${statusAbbrevColors[status]}-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
                      ${status}
                    </span>
                  </div>
                </div>
                <div class="p-5">
                  <div class="mb-3">
                    <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                      ${launchesData.results[i].name}
                    </h4>
                    <p class="text-sm text-slate-400 flex items-center gap-2">
                      <i class="fas fa-building text-xs"></i>
                      ${launch_service_provider}
                    </p>
                  </div>
                  <div class="space-y-2 mb-4">
                    <div class="flex items-center gap-2 text-sm">
                      <i class="fas fa-calendar text-slate-500 w-4"></i>
                      <span class="text-slate-300">${formattedLaunchDate}</span>
                    </div>
                    <div class="flex items-center gap-2 text-sm">
                      <i class="fas fa-clock text-slate-500 w-4"></i>
                      <span class="text-slate-300">${formattedLaunchTime}</span>
                    </div>
                    <div class="flex items-center gap-2 text-sm">
                      <i class="fas fa-rocket text-slate-500 w-4"></i>
                      <span class="text-slate-300">${rocketName}</span>
                    </div>
                    <div class="flex items-center gap-2 text-sm">
                      <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                      <span class="text-slate-300 line-clamp-1">${location.slice(0, 25)}</span>
                    </div>
                  </div>
                  <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
                    <button
                      class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                      Details
                    </button>
                    <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                      <i class="far fa-heart"></i>
                    </button>
                  </div>
                </div>
              </div>


                     `

            }
            launchegrid.innerHTML = ContainerOfData;

        }
        else if (!response.ok) {
            launchegrid.innerHTML =
                `
             <div class="col-span-full text-center py-12">
                <i class="fas fa-exclamation-triangle text-red-400 text-5xl mb-4"></i>
                <p class="text-slate-400 text-lg">Failed to load launches data</p>
                <p class="text-slate-500 text-sm mt-2">Please try again later</p>
            </div>
            `;

        }

    } catch (error) {
        const p = document.createElement("p");
        p.className = "text-slate-500 text-sm mt-2";
        p.textContent = error.message;
        apodLoading.append(p);
    }
}
async function showFeaturedLaunches() {
    let response = await fetch(`https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=1`);

    try {
        if (response.ok) {
            const launchesData = await response.json();
            const launch_service_provider = launchesData.results[0].launch_service_provider.name;
            const rocketName = launchesData.results[0].rocket.configuration.name;
            const location = launchesData.results[0].pad.location.name;
            const country = launchesData.results[0].pad.location.country.name;
            const description = launchesData.results[0].mission.description;
            const status = launchesData.results[0].status.abbrev;
            const launchDate = new Date(launchesData.results[0].net);
            const currentDate = new Date();
            const formattedLaunchDate = launchDate.toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric"
            });
            const formattedLaunchTime = launchDate.toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
                timeZone: "UTC"
            }) + " UTC";
            const millisecondsUntilLaunch = launchDate - currentDate;
            const daysUntilLaunch = Math.max(
                0,
                Math.ceil(millisecondsUntilLaunch / (1000 * 60 * 60 * 24))
            );
            featuredlaunchHolder.innerHTML =
                `
                  <div
                class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
                <div
                  class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity">
                </div>
                <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                  <div class="flex flex-col justify-between">
                    <div>
                      <div class="flex items-center gap-3 mb-4">
                        <span
                          class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2">
                          <i class="fas fa-star"></i>
                          Featured Launch
                        </span>
                        <span class="px-4 py-1.5 bg-${statusAbbrevColors[status]}-500/20 text-${statusAbbrevColors[status]}-400 rounded-full text-sm font-semibold">
                         ${status}
                        </span>
                      </div>
                      <h3 class="text-3xl font-bold mb-3 leading-tight">
                        ${launchesData.results[0].name}
                      </h3>
                      <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
                        <div class="flex items-center gap-2">
                          <i class="fas fa-building"></i>
                          <span>${launch_service_provider}</span>
                        </div>
                        <div class="flex items-center gap-2">
                          <i class="fas fa-rocket"></i>
                          <span>${rocketName}</span>
                        </div>
                       </div>
                         ${daysUntilLaunch > 0
                    ? `
                             <div class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6">
                         <i class="fas fa-clock text-2xl text-blue-400"></i>
                            <div>
                           <p class="text-2xl font-bold text-blue-400">${daysUntilLaunch}</p>
                           <p class="text-xs text-slate-400">Days Until Launch</p>
                                </div>
                             </div>
                             `
                    : ""
                }
                 

                      <div class="grid xl:grid-cols-2 gap-4 mb-6">
                        <div class="bg-slate-900/50 rounded-xl p-4">
                          <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                            <i class="fas fa-calendar"></i>
                            Launch Date
                          </p>
                          <p class="font-semibold">${formattedLaunchDate}</p>
                        </div>
                        <div class="bg-slate-900/50 rounded-xl p-4">
                          <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                            <i class="fas fa-clock"></i>
                            Launch Time
                          </p>
                          <p class="font-semibold">${formattedLaunchTime}</p>
                        </div>
                        <div class="bg-slate-900/50 rounded-xl p-4">
                          <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                            <i class="fas fa-map-marker-alt"></i>
                            Location
                          </p>
                          <p class="font-semibold text-sm">${location}</p>
                        </div>
                        <div class="bg-slate-900/50 rounded-xl p-4">
                          <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                            <i class="fas fa-globe"></i>
                            Country
                          </p>
                          <p class="font-semibold">${country}</p>
                        </div>
                      </div>
                      <p class="text-slate-300 leading-relaxed mb-6">
                      ${description}
                      </p>
                    </div>
                    <div class="flex flex-col md:flex-row gap-3">
                      <button
                        class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2">
                        <i class="fas fa-info-circle"></i>
                        View Full Details
                      </button>
                      <div class="icons self-end md:self-center">
                        <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                          <i class="far fa-heart"></i>
                        </button>
                        <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                          <i class="fas fa-bell"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div class="relative">
                    <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
                      <!-- Placeholder image/icon since we can't load external images reliably without correct URLs -->
                      <div class="flex items-center justify-center h-full min-h-[400px] bg-slate-800">
                        <img 
                            src="${launchesData.results[0].image?.image_url}"
                            alt="${launchesData.results[0].name}"
                            class="w-full h-full object-cover"
                         onerror="this.onerror=null; this.src='./assets/images/launch-placeholder.png';"
                        />
                      
                      </div>
                      <div class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"></div>
                    </div>
                  </div>
                </div>
              </div>

            `;




        }
        else if (!response.ok) {
            featuredlaunch.innerHTML =
                `
             <div class="col-span-full text-center py-12">
                <i class="fas fa-exclamation-triangle text-red-400 text-5xl mb-4"></i>
                <p class="text-slate-400 text-lg">Failed to load launches data</p>
                <p class="text-slate-500 text-sm mt-2">Please try again later</p>
            </div>
            `;

        }

    } catch (error) {
        const p = document.createElement("p");
        p.className = "text-slate-500 text-sm mt-2";
        p.textContent = error.message;
        apodLoading.append(p);
    }

}
async function showPlanets() {
    let response = await fetch(`https://solar-system-opendata-proxy.vercel.app/api/planets`);
    let container = "";
    try {
        if (response.ok) {
            response = await response.json();
            const planetsData = response.bodies.filter(s => s.isPlanet === !0)
            showEarthInfo(planetsData.filter(planet => planet.englishName === "Earth"));
            showplanetcomparison(planetsData);

            planetsData.forEach(planet => {
                container +=
                    `
                    <div
                          class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
                         data-planet-id="mercury" style="--planet-color: ${planetColor[planet.englishName.toLowerCase()]}" onmouseover="this.style.borderColor='${planetColor[planet.englishName.toLowerCase()]}80' "
                         onmouseout="this.style.borderColor='#334155'">
                         <div class="relative mb-3 h-24 flex items-center justify-center">
                           <img class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                             src="${planetStaticImages[planet.englishName.toLowerCase()]}" alt="${planet.englishName}" />
                         </div>
                          <h4 class="font-semibold text-center text-sm">${planet.englishName}</h4>
                         <p class="text-xs text-slate-400 text-center">${(planet.semimajorAxis / 149597870.7).toFixed(2)} AU</p>
                         </div>

                `;

            });
            planetsgrid.innerHTML = container;

        }
        else if (!response.ok) {
            planetsgrid.innerHTML =
                `
              <div class="col-span-full text-center py-8">
                    <i class="fas fa-exclamation-triangle text-red-400 text-4xl mb-4"></i>
                    <p class="text-slate-400">Failed to load planets data. Please try again later.</p>
                </div>
            `;

        }

    } catch (error) {
        const p = document.createElement("p");
        p.className = "text-slate-500 text-sm mt-2";
        p.textContent = error.message;
        apodLoading.append(p);
    }
    console.log();



}
function showEarthInfo(earth) {
    const formatSci = (val, exp, unit) => `${val} × 10${toSuperscript(exp)} ${unit}`;
    const toSuperscript = (num) => {
        const map = { 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
        return String(num).split("").map(d => map[d] ?? d).join("");
    };
    const km = (val) => val ? `${(val / 1000).toLocaleString(undefined, { maximumFractionDigits: 1 })}M km` : "N/A";
    const safe = (val, suffix = "") => (val !== null && val !== undefined && val !== "") ? `${val}${suffix}` : "N/A";

    choosenPlanet.innerHTML =
        `
     <div
            class="xl:col-span-2 bg-slate-800/50 border border-slate-700 rounded-xl md:rounded-2xl p-4 md:p-6 lg:p-8">
            <div class="flex flex-col xl:flex-row xl:items-start space-y-4 xl:space-y-0">
              <div class="relative h-48 w-48 md:h-64 md:w-64 shrink-0 mx-auto xl:mr-6">
                <img id="planet-detail-image" class="w-full h-full object-contain" src="${earth[0].image}"
                  alt="${earth[0].englishName} planet detailed realistic render" />
              </div>
              <div class="flex-1">
                <div class="flex items-center justify-between mb-3 md:mb-4">
                  <h3 id="planet-detail-name" class="text-2xl md:text-3xl font-space font-bold">
                    ${earth[0].englishName}
                  </h3>
                  <button class="w-10 h-10 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                    <i class="far fa-heart"></i>
                  </button>
                </div>
                <p id="planet-detail-description"
                  class="text-slate-300 mb-4 md:mb-6 leading-relaxed text-sm md:text-base">
                  ${earth[0].description}
                </p>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-2 md:gap-4 mt-4">
              <div class="bg-slate-900/50 rounded-lg p-3 md:p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-ruler text-xs"></i>
                  <span class="text-xs">Semimajor Axis</span>
                </p>
                <p id="planet-distance" class="text-sm md:text-lg font-semibold">
                  ${km(earth[0].semimajorAxis)}
                </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-circle"></i>
                  Mean Radius
                </p>
                <p id="planet-radius" class="text-lg font-semibold">
                  ${safe(earth[0].meanRadius, " km")}
                </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-weight"></i>
                  Mass
                </p>
                <p id="planet-mass" class="text-lg font-semibold">
                  ${earth[0].mass ? formatSci(earth[0].mass.massValue, earth[0].mass.massExponent, "kg") : "N/A"}
                </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-compress"></i>
                  Density
                </p>
                <p id="planet-density" class="text-lg font-semibold">
                  ${safe(earth[0].density, " g/cm³")}
                </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-sync-alt"></i>
                  Orbital Period
                </p>
                <p id="planet-orbital-period" class="text-lg font-semibold">
                  ${safe(earth[0].sideralOrbit, " days")}
                </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-redo"></i>
                  Rotation Period
                </p>
                <p id="planet-rotation" class="text-lg font-semibold">
                  ${safe(earth[0].sideralRotation, " hours")}
                </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-moon"></i>
                  Moons
                </p>
                <p id="planet-moons" class="text-lg font-semibold">${earth[0].moons ? earth[0].moons.length : 0}</p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-arrows-alt-v"></i>
                  Gravity
                </p>
                <p id="planet-gravity" class="text-lg font-semibold">
                  ${safe((earth[0].gravity / 1000).toFixed(2), " m/s²")}
                </p>
              </div>
            </div>
          </div>
          <div class="space-y-6">
            <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
              <h4 class="font-semibold mb-4 flex items-center">
                <i class="fas fa-user-astronaut text-purple-400 mr-2"></i>
                Discovery Info
              </h4>
              <div class="space-y-3 text-sm">
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Discovered By</span>
                  <span id="planet-discoverer" class="font-semibold text-right">${earth[0].discoveredBy || "Known since antiquity"}</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Discovery Date</span>
                  <span id="planet-discovery-date" class="font-semibold">${earth[0].discoveryDate || "Ancient"}</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Body Type</span>
                  <span id="planet-body-type" class="font-semibold">${earth[0].bodyType}</span>
                </div>
                <div class="flex justify-between items-center py-2">
                  <span class="text-slate-400">Volume</span>
                  <span id="planet-volume" class="font-semibold">
                    ${earth[0].vol ? formatSci(earth[0].vol.volValue, earth[0].vol.volExponent, "km³") : "N/A"}
                  </span>
                </div>
              </div>
            </div>
            <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
              <h4 class="font-semibold mb-4 flex items-center">
                <i class="fas fa-satellite text-blue-400 mr-2"></i>
                Orbital Characteristics
              </h4>
              <div class="space-y-3 text-sm">
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Perihelion</span>
                  <span id="planet-perihelion" class="font-semibold">${km(earth[0].perihelion)}</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Aphelion</span>
                  <span id="planet-aphelion" class="font-semibold">${km(earth[0].aphelion)}</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Eccentricity</span>
                  <span id="planet-eccentricity" class="font-semibold">${safe(earth[0].eccentricity)}</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Inclination</span>
                  <span id="planet-inclination" class="font-semibold">${safe(earth[0].inclination, "°")}</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Axial Tilt</span>
                  <span id="planet-axial-tilt" class="font-semibold">${safe(earth[0].axialTilt, "°")}</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Avg Temperature</span>
                  <span id="planet-temp" class="font-semibold">${earth[0].avgTemp ? (earth[0].avgTemp - 273.15).toFixed(0) + "°C" : "N/A"}</span>
                </div>
                <div class="flex justify-between items-center py-2">
                  <span class="text-slate-400">Escape Velocity</span>
                  <span id="planet-escape" class="font-semibold">${earth[0].escape ? (earth[0].escape / 1000).toFixed(1) + " km/s" : "N/A"}</span>
                </div>
              </div>
            </div>
            <button class="w-full py-3 bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors font-semibold">
              <i class="fas fa-book mr-2"></i>Learn More
            </button>
          </div>
    `;
}
function showplanetcomparison(planets) {
    var container = "";
    planets.forEach(planet => {
        const style = typeStyles[planet.type] || {
            bg: "#64748b80",
            text: "#cbd5e1"
        };
        const safeMoons = (moons) => (Array.isArray(moons) ? moons.length : 0)
        const distanceAU = (planet.semimajorAxis / 149597870.7).toFixed(2);
        const diameterKM = ((planet.meanRadius || 0) * 2).toLocaleString(undefined, {
            maximumFractionDigits: 0
        });

        const orbitalPeriod =
            planet.sideralOrbit > 365
                ? `${(planet.sideralOrbit / 365.25).toFixed(2)} years`
                : `${planet.sideralOrbit.toFixed(0)} days`;

        const massEarth = planet.mass
            ? ((planet.mass.massValue * Math.pow(10, planet.mass.massExponent)) / 5.972e24).toFixed(3)
            : "N/A";

        container += `
        <tr class="hover:bg-slate-800/30 transition-colors">
            <td class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10">
                <div class="flex items-center space-x-2 md:space-x-3">
                    <div class="w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0"
                        style="background-color: ${planetColor[planet.englishName.toLowerCase()]}">
                    </div>

                    <span class="font-semibold text-sm md:text-base whitespace-nowrap">
                        ${planet.englishName}
                    </span>
                </div>
            </td>

            <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300">
                ${distanceAU}
            </td>

            <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300">
                ${diameterKM}
            </td>
               <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300">
                ${massEarth}
                </td>          
               <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300">
                ${orbitalPeriod}
            </td>

               <td class="px-4 md:px-6 py-3 md:py-4 text-slate-300">
                ${planet.moons ? planet.moons.length : 0}
            </td>

               <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
                <span class="px-2 py-1 rounded text-xs"
                    style="background-color:${style.bg}; color:${style.text}">
                    ${planet.type}
                </span>
            </td>
        </tr>
        `;
    });

    document.getElementById("planet-comparison-tbody").innerHTML = container;
}
