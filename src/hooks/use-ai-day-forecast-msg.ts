import { useCallback } from "react";
import { useAiRequest } from "./use-ai-request";
import { useCurrentLocation } from "./use-current-location";
import { useLocationForecast } from "./use-location-forecast";

export const useAiDayForecastMsg = () => {
	const { currentLocation } = useCurrentLocation();

	const { refetch } = useLocationForecast(currentLocation, true);
	const { summarize } = useAiRequest();

	const fetchMsg = useCallback(async () => {
		const data = (await refetch()).data;
		const result = await summarize(String(data), "daily");
		if (typeof result !== "string" || result.length === 0) {
			return "";
		}
		return result;
	}, [summarize, refetch]);
	return { fetchMsg };
};
