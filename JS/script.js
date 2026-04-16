

let states = [
    { 
        "id": 1,
        "name": "Andhra Pradesh",
        "shortName": "(AP)" 
    },
    { 
        "id": 2, 
        "name": "Arunachal Pradesh", 
        "shortName": "(AR)" 
    },
    { 
        "id": 3, 
        "name": "Assam", 
        "shortName": "(AS)" 
    },
    { 
        "id": 4, 
        "name": "Bihar", 
        "shortName": "(BR)" 
    },
    { 
        "id": 5, 
        "name": "Chhattisgarh", 
        "shortName": "(CG)" 
    },
    { 
        "id": 6, 
        "name": "Goa", 
        "shortName": "(GA)" 
    },
    { 
        "id": 7, 
        "name": "Gujarat", 
        "shortName": "(GJ)"
    },
    { 
        "id": 8, 
        "name": "Haryana", 
        "shortName": "(HR)" 
    },
    { 
        "id": 9, 
        "name": "Himachal Pradesh", 
        "shortName": "(HP)" 
    },
    { 
        "id": 10, 
        "name": "Jharkhand", 
        "shortName": "(JH)" 
    },
    { 
        "id": 11, 
        "name": "Karnataka", 
        "shortName": "(KA)" 
    },
    { 
        "id": 12, 
        "name": "Kerala", 
        "shortName": "(KL)" 
    },
    { 
        "id": 13, 
        "name": "Madhya Pradesh", 
        "shortName": "(MP)" 
    },
    { 
        "id": 14, 
        "name": "Maharashtra",
         "shortName": "(MH)" 
    },
    { 
        "id": 15, 
        "name": "Manipur", 
        "shortName": "(MN)" 
    },
    { 
        "id": 16, 
        "name": "Meghalaya", 
        "shortName": "(ML)" 
    },
    { 
        "id": 17, 
        "name": "Mizoram", 
        "shortName": "(MZ)" 
    },
    { 
        "id": 18, 
        "name": "Nagaland", 
        "shortName": "(NL)" 
    },   
    { 
        "id": 19, 
        "name": "Odisha", 
        "shortName": "(OD)" 
    },
    { 
        "id": 20, 
        "name": "Punjab", 
        "shortName": "(PB)" 
    },
    { 
        "id": 21, 
        "name": "Rajasthan", 
        "shortName": "(RJ)" 
    },
    { 
        "id": 22, 
        "name": "Sikkim", 
        "shortName": "(SK)" 
    },
    { 
        "id": 23, 
        "name": "Tamil Nadu", 
        "shortName": "(TN)" 
    },
    { 
        "id": 24, 
        "name": "Telangana", 
        "shortName": "(TS)" 
    },
    { 
        "id": 25, 
        "name": "Tripura", 
        "shortName": "(TR)" 
    },
    { 
        "id": 26, 
        "name": "Uttar Pradesh", 
        "shortName": "(UP)" 
    },
    { 
        "id": 27, 
        "name": "Uttarakhand", 
        "shortName": "(UK)" 
    },
    { 
        "id": 28, 
        "name": "West Bengal", 
        "shortName": "(WB)" 
    },
    {
        "id": 29, 
        "name": "Andaman and Nicobar Islands", 
        "shortName": "(AN)" 
    },
    {
        "id": 30, 
        "name": "Chandigarh", 
        "shortName": "(CH)" 
    },
    {
        "id": 31, 
        "name": "Dadra and Nagar Haveli and Daman and Diu", 
        "shortName": "(DN)" 
    },
    {
        "id": 32, 
        "name": "Delhi", 
        "shortName": "(DL)" 
    },
    {
        "id": 33, 
        "name": "Jammu and Kashmir", 
        "shortName": "(JK)" 
    },
    {
        "id": 34, 
        "name": "Ladakh", 
        "shortName": "(LA)" 
    },
    {
        "id": 35, 
        "name": "Lakshadweep", 
        "shortName": "(LD)" 
    },
    {
        "id": 36, 
        "name": "Puducherry", 
        "shortName": "(PY)" 
    }
];


const searchBox = document.querySelector('#city-input');
const stateContainer = document.querySelector('.div-container');
const searchDropdown = document.querySelector('.state-list');
const searchBtn = document.querySelector('#search-button');
const weatherInfoSection = document.querySelector('.display')

const apiKey = 'f01f532213bdd0cbec7c661dbea0f11e'

const stateTxt = document.querySelector('.state-txt')
const tempTxt = document.querySelector('#temperature')
const temperatureValueTxt = document.querySelector('#temperature-value-txt')
const humidityValueTxt = document.querySelector('#humidity-value-txt')
const windValueTxt = document.querySelector('#wind-value-txt')
const currentDataTxt = document.querySelector('.display-date')
const weatherSummaryImg = document.querySelector('.display-img')

const forecastItemsContainer = document.querySelector('.days-forecast')




searchBtn.addEventListener('click', () => {
    if(searchBox.value.trim() != ''){
        apiDisplay(searchBox.value)
        searchBox.value = ''
        searchBox.blur()
    }
});

searchBox.addEventListener('keydown', (event) => {
    if(event.key == 'Enter' &&
        searchBox.value.trim() != ''
    ) {
        apiDisplay(searchBox.value)
        searchBox.value = ''
        searchBox.blur()
    }
});

async function getFetchData(endPoint, city){
    const apiUrl = `https://pro.openweathermap.org/data/2.5/${endPoint}?q=${city}&appid=${apiKey}&units=matric`

    const response = await fetch(apiUrl)

    return response.json()
}

function getWeatherIcon(id) {
    if (id <= 232) return 'icon-storm.webp'
    if (id <= 321) return 'icon-drizzle.webp'
    if (id <= 531) return 'icon-rain.webp'
    if (id <= 622) return 'icon-snow.webp'
    if (id <= 800) return 'icon-sunny.webp'
    else return 'icon-partly-cloudy.webp'
}

function getCurrentDate() {
    const currentDate = new Date()
    const options = {
        weekday: 'short',
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    }
    return currentDate.toLocaleDateString('en-GB', options)
}


async function apiDisplay(city) {
    const weatherData = await getFetchData('weather', city)

    console.log(weatherData)

    const {
        name: state,
        main: { temp, humidity },
        weather: [{ id }],
        wind: { speed }
    } = weatherData

    stateTxt.textContent = state
    tempTxt.textContent = Math.round(temp) + ' °C'
    temperatureValueTxt.textContent = Math.round(temp) + ' °C'
    humidityValueTxt.textContent = humidity + '%'
    windValueTxt.textContent = speed + ' km/h'

    currentDataTxt.textContent = getCurrentDate()
    weatherSummaryImg.src = `./assets/images/${getWeatherIcon(id)}`

    await updateForecastInfo(city)
    // showDisplaySection(weatherInfoSection)


}

async function updateForecastInfo(city) {
    const forecastData = await getFetchData('forecast', city)

    const timeTaken = '12:00:00'
    const todayDate = new Date().toISOString().split('T')[0]

    forecastItemsContainer.innerHTML = ''
    forecastData.list.forEach(forecastWeather => {
        if(forecastWeather.dt_txt.includes(timeTaken) && 
            !forecastWeather.dt_txt.includes(todayDate)){
            updateForecastitems(forecastWeather)
        }
        
    })

}

function updateForecastitems(weatherData){
    console.log(weatherData)
    const {
        dt_txt: date,
        weather: [{ id }],
        main: { temp }
    } = weatherData

    const dateTaken = new Date(date)
    const dateOption = {
        day: '2-digit',
        month: 'short'
    }

    const dateResult = dateTaken.toLocaleDateString('en-Us', dateOption)

    const forecastItem = `
        <div class="day-forecast">
            ${dateResult}
            <div><img class="forecast-img" src="./assets/images/${getWeatherIcon(id)}" alt=""></div>
            <div class="percent">
                <div class="persent-number">${Math.round(temp)} °C</div>
            </div>
        </div>
    `

    forecastItemsContainer.insertAdjacentHTML('beforeend', forecastItem)

}


function debounce(func, delay){
    let timeout;
    return function(){
        clearTimeout(timeout);
        timeout = setTimeout(func, delay);
    }
}


const handleSearch = () => {
    let input = searchBox.value.toLowerCase();
    let result = [];

    if(input.length){
        result = states.filter(item =>
            item.name.toLowerCase().includes(input) ||
            item.shortName.toLowerCase().includes(input)
        );
    }

    display(result);
};

searchBox.addEventListener('keyup', debounce(handleSearch, 300));


function display(result){
    if(result.length === 0){
        searchDropdown.innerHTML = "<li>No results found</li>";
        return;
    }

    const content = result.map(item => {
        return `<li data-name="${item.name}">${item.name} ${item.shortName}</li>`;
    });

    searchDropdown.innerHTML = content.join("");
}


searchDropdown.addEventListener('click', (e) => {
    if(e.target.tagName === 'LI'){

        const stateName = e.target.getAttribute('data-name');

        searchBox.value = stateName; // ✅ ONLY NAME (no short name)

        stateContainer.style.display = 'none';
    }
});


searchBox.addEventListener('input', () => {
    stateContainer.style.display = searchBox.value ? 'block' : 'none';
});









apiDisplay("Delhi");