// Импорт конфигурации
import CONFIG, { Config } from './config';
import { translations } from './localization';

// Интерфейс для данных о погоде
export interface WeatherData {
    city: string;
    temperature: number;
    description: string;
    humidity: number;
    windSpeed: number;
}

// Класс Weather для обработки данных о погоде
export class Weather {
    city: string;
    temperature: number;
    description: string;
    humidity: number;
    windSpeed: number;

    constructor(city: string, temperature: number, description: string, humidity: number, windSpeed: number) {
        this.city = city;
        this.temperature = temperature;
        this.description = description;
        this.humidity = humidity;
        this.windSpeed = windSpeed;
    }

    // Метод для отображения информации о погоде
    display(): string {
        return '<div class="weather-info">' +
            '<div class="city-name">' + this.city + '</div>' +
            '<div class="temperature">' + this.temperature + '°C</div>' +
            '<div class="description">' + this.description + '</div>' +
            '<div>' + translations.humidity + ': ' + this.humidity + '%</div>' +
            '<div>' + translations.wind + ': ' + this.windSpeed + ' ' + translations.windSpeed + '</div>' +
            '</div>';
    }
}

// Класс WeatherService для обработки API вызовов
export class WeatherService {
    private config: Config;

    constructor() {
        this.config = CONFIG;
    }

    // Метод для получения данных о погоде из API OpenWeatherMap
    getWeatherData(city: string, callback: (error: string | null, data: WeatherData | null) => void): void {
        const xhr = new XMLHttpRequest();
        const url = this.config.API_URL + '?q=' + city + '&appid=' + this.config.API_KEY + '&units=metric&lang=ru';

        xhr.open('GET', url, true);

        xhr.onload = function () {
            if (xhr.status === 200) {
                const data = JSON.parse(xhr.responseText);
                const weatherData: WeatherData = {
                    city: data.name,
                    temperature: Math.round(data.main.temp),
                    description: data.weather[0].description,
                    humidity: data.main.humidity,
                    windSpeed: data.wind.speed
                };
                callback(null, weatherData);
            } else {
                callback(translations.cityNotFound, null);
            }
        };

        xhr.onerror = function () {
            callback(translations.networkError, null);
        };

        xhr.send();
    }
}