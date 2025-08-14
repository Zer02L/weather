import { Weather } from './weather';
import { WeatherService } from './weather';
import { translations } from './localization';

// Контроллер приложения
export class WeatherApp {
    private weatherService: WeatherService;
    private cityInput: HTMLInputElement;
    private searchBtn: HTMLButtonElement;
    private weatherDisplay: HTMLElement;

    constructor() {
        this.weatherService = new WeatherService();
        this.cityInput = document.getElementById('city-input') as HTMLInputElement;
        this.searchBtn = document.getElementById('search-btn') as HTMLButtonElement;
        this.weatherDisplay = document.getElementById('weather-display') as HTMLElement;

        // Привязка обработчиков событий
        this.init();
    }

    // Инициализация приложения
    init(): void {
        const self = this;
        
        // Обработчик события клика по кнопке поиска
        this.searchBtn.addEventListener('click', function() {
            self.searchWeather();
        });

        // Обработчик события нажатия клавиши Enter
        this.cityInput.addEventListener('keypress', function(event: KeyboardEvent) {
            if (event.key === 'Enter') {
                self.searchWeather();
            }
        });
    }

    // Поиск данных о погоде
    searchWeather(): void {
        const cityName = this.cityInput.value.trim();

        if (cityName === '') {
            this.showError(translations.enterCityName);
            return;
        }

        // Отображение сообщения о загрузке
        this.weatherDisplay.innerHTML = '<p>' + translations.loading + '</p>';
        this.weatherDisplay.className = 'weather-display';

        // Получение данных о погоде из API
        this.weatherService.getWeatherData(cityName, (error, weatherData) => {
            if (error) {
                this.showError(error);
            } else if (weatherData) {
                const weather = new Weather(
                    weatherData.city,
                    weatherData.temperature,
                    weatherData.description,
                    weatherData.humidity,
                    weatherData.windSpeed
                );
                this.displayWeather(weather);
            }
        });
    }

    // Отображение информации о погоде
    displayWeather(weather: Weather): void {
        this.weatherDisplay.innerHTML = weather.display();
        this.weatherDisplay.className = 'weather-display';
    }

    // Отображение сообщения об ошибке
    showError(message: string): void {
        this.weatherDisplay.innerHTML = '<p class="error">' + message + '</p>';
        this.weatherDisplay.className = 'weather-display';
    }
}
