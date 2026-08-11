import { useEffect, useMemo, useRef } from "react";
import { useAiRequest } from "./use-ai-request";
import { useCurrentLocation } from "./use-current-location";
import { useLocationWeeklyForecast } from "./use-location-weekly-forecast";

export const useAiWeekForecastAnalysis = () => {
	const { currentLocation } = useCurrentLocation();
	const { dailyData } = useLocationWeeklyForecast(currentLocation);
	const { summarize, summary, isLoading, isError, error, reset } =
		useAiRequest();

	const summarizeRef = useRef(summarize);
	summarizeRef.current = summarize;

	const dailyDataString = useMemo(() => JSON.stringify(dailyData), [dailyData]);

	useEffect(() => {
		if (!dailyDataString || dailyDataString === "{}") return;
		summarizeRef.current(dailyDataString);
	}, [dailyDataString]);

	const handleRetry = () => {
		reset();
		summarizeRef.current(dailyDataString);
	};

	return { isLoading, isError, error, summary, handleRetry };
};
