import Constants from "expo-constants";
import {
	cancelAllScheduledNotificationsAsync,
	getExpoPushTokenAsync,
	SchedulableTriggerInputTypes,
	scheduleNotificationAsync,
	setNotificationHandler,
} from "expo-notifications";
import { useCallback } from "react";
import { useAiDayForecastMsg } from "./use-ai-day-forecast-msg";

setNotificationHandler({
	handleNotification: async () => ({
		shouldPlaySound: true,
		shouldSetBadge: true,
		shouldShowBanner: true,
		shouldShowList: true,
	}),
});

export const useNotifications = () => {
	const projectId =
		Constants?.expoConfig?.extra?.eas?.projectId ??
		Constants?.easConfig?.projectId;

	const { fetchMsg } = useAiDayForecastMsg();
	async function sendPushNotification() {
		if (!projectId) {
			console.warn("Missing projectId, cannot obtain push token");
			return;
		}
		const pushTokenString = (
			await getExpoPushTokenAsync({
				projectId,
			})
		).data;
		const message = {
			to: pushTokenString,
			sound: "default",
			title: "Original Title",
			body: "And here is the body!",
			data: { someData: "goes here" },
		};

		await fetch("https://exp.host/--/api/v2/push/send", {
			method: "POST",
			headers: {
				Accept: "application/json",
				"Accept-encoding": "gzip",
				"Content-Type": "application/json",
			},
			body: JSON.stringify(message),
		});
	}

	const scheduleDailyForecastNotifications = useCallback(async () => {
		try {
			const response = await fetchMsg();
			if (!response) return;

			const { title, msg } = JSON.parse(response);

			await cancelAllScheduledNotificationsAsync();
			await scheduleNotificationAsync({
				content: { title, body: msg },
				trigger: {
					type: SchedulableTriggerInputTypes.DAILY,
					hour: 9,
					minute: 0,
				},
			});
		} catch (error) {
			console.warn("Failed to schedule notification:", error);
		}
	}, [fetchMsg]);

	return {
		sendPushNotification,
		scheduleDailyForecastNotifications,
	};
};
