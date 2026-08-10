import type MaterialDesignIcons from "@react-native-vector-icons/material-design-icons";
import type { ComponentProps } from "react";

export interface TLocation {
	id: number;
	name: string;
	latitude: number;
	longitude: number;
	admin1: string;
	admin1_id: number;
	country: string;
	country_code: string;
	country_id: number;
	elevation: number;
	feature_code: string;
	population: number;
	timezone: string;
}

export interface StoredTLocation {
	id: number;
	name: string;
	country: string;
	latitude: number;
	longitude: number;
}

export type TCurrentWeatherResponse = {
	latitude: number;
	longitude: number;
	generationtime_ms: number;
	utc_offset_seconds: number;
	timezone: string;
	timezone_abbreviation: string;
	elevation: number;
	current_units: {
		time: string;
		interval: string;
		temperature_2m: string;
		apparent_temperature: string;
		precipitation: string;
		rain: string;
		relative_humidity_2m: string;
		weather_code: string;
		wind_speed_10m: string;
		wind_direction_10m: string;
		wind_gusts_10m: string;
		pressure_msl: string;
		cloud_cover: string;
		visibility: string;
		dew_point_2m: string;
		is_day: string;
	};
	current: {
		time: string;
		interval: number;
		temperature_2m: number;
		apparent_temperature: number;
		precipitation: number;
		rain: number;
		relative_humidity_2m: number;
		weather_code: number;
		wind_speed_10m: number;
		wind_direction_10m: number;
		wind_gusts_10m: number;
		pressure_msl: number;
		cloud_cover: number;
		visibility: number;
		dew_point_2m: number;
		is_day: number;
	};
	daily_units: {
		time: string;
		sunrise: string;
		sunset: string;
	};
	daily: {
		time: string[];
		sunrise: string[];
		sunset: string[];
	};
};

export type TForecastHourly = {
	time: string[];
	temperature_2m: number[];
	relative_humidity_2m: number[];
	precipitation_probability: number[];
	precipitation: number[];
	apparent_temperature: number[];
	weather_code: number[];
	wind_speed_10m: number[];
};

export type TForecastResponse = {
	latitude: number;
	longitude: number;
	generationtime_ms: number;
	utc_offset_seconds: number;
	timezone: string;
	timezone_abbreviation: string;
	hourly_units?: Record<string, string>;
	hourly: TForecastHourly;
};

export type IconName = ComponentProps<typeof MaterialDesignIcons>["name"];

export type HourlyItem = {
	time: Date;
	temperature: number;
	apparentTemperature: number;
	precipitationProbability: number;
	precipitation: number;
	weatherCode: number;
	windSpeed: number;
};

export type TDailyForecast = {
	time: string[];
	weather_code: number[];
	temperature_2m_max: number[];
	temperature_2m_min: number[];
	apparent_temperature_max: number[];
	apparent_temperature_min: number[];
	precipitation_sum: number[];
	precipitation_probability_max: number[];
	sunrise: string[];
	sunset: string[];
	wind_speed_10m_max: number[];
	wind_gusts_10m_max: number[];
};

export type TDailyForecastResponse = {
	latitude: number;
	longitude: number;
	elevation: number;
	generationtime_ms: number;
	utc_offset_seconds: number;
	timezone: string;
	timezone_abbreviation: string;
	daily_units?: Record<string, string>;
	daily: TDailyForecast;
};

export type DailyItem = {
	time: string;
	weatherCode: number;
	tempMax: number;
	tempMin: number;
	feelsLikeMax: number;
	feelsLikeMin: number;
	precipitationSum: number;
	precipitationProbability: number;
	windSpeedMax: number;
	windGustsMax: number;
	sunrise: Date;
	sunset: Date;
};
