import { Store } from "@/store";
import type { StoredTLocation } from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
	getCurrentPositionAsync,
	requestForegroundPermissionsAsync,
	reverseGeocodeAsync,
} from "expo-location";

export const useUserLocation = () => {
	const queryClient = useQueryClient();

	const { mutate, data, error, isPending } = useMutation({
		mutationFn: async () => {
			const { status } = await requestForegroundPermissionsAsync();
			if (status !== "granted") {
				throw new Error("Permission to access location was denied");
			}

			const location = await getCurrentPositionAsync({
				accuracy: 6,
			});

			const reversedLocation = await reverseGeocodeAsync(location.coords);
			const firstResult = reversedLocation[0];

			const locationData: StoredTLocation = {
				id: -1,
				latitude: location.coords.latitude,
				longitude: location.coords.longitude,
				name: firstResult?.city || "No city found",
				country: firstResult?.country || "No country found",
			};

			await Store.save("my-location", JSON.stringify(locationData));

			return locationData;
		},
		onSuccess: (newData) => {
			queryClient.setQueryData(["userLocation"], newData);
		},
	});

	return {
		requestLocation: mutate,
		location: data,
		error,
		isLoading: isPending,
	};
};
