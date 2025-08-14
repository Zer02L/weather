// config.ts - Файл конфигурации для API ключей и настроек
export interface Config {
    API_KEY: string;
    API_URL: string;
}

const CONFIG: Config = {
    API_KEY: 'YOUR_API_KEY_HERE', // Замените на ваш API ключ OpenWeatherMap
    API_URL: 'https://api.openweathermap.org/data/2.5/weather'
};

export default CONFIG;
