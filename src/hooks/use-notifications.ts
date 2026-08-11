import Constants from "expo-constants";
import {
	getExpoPushTokenAsync,
	setNotificationHandler,
} from "expo-notifications";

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

	async function sendPushNotification() {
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
				"Accept-encoding": "gzip, deflate",
				"Content-Type": "application/json",
			},
			body: JSON.stringify(message),
		});
	}

	return { sendPushNotification };
};
