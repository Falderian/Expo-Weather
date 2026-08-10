import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
	getCurrentPositionAsync,
	requestForegroundPermissionsAsync,
	reverseGeocodeAsync,
} from "expo-location";
import { Store } from "@/store";
import type { StoredTLocation, TLocation } from "@/types";

const USER_LOCATION_KEY = "userLocation";

const toTLocation = (stored: StoredTLocation): TLocation => ({
	id: stored.id,
	latitude: stored.latitude,
	longitude: stored.longitude,
	name: stored.name,
	country: `${stored.country} | Your location`,
	admin1: "",
	admin1_id: 0,
	country_code: "",
	country_id: 0,
	elevation: 0,
	feature_code: "",
	population: 0,
	timezone: "",
});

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
			queryClient.setQueryData([USER_LOCATION_KEY], toTLocation(newData));
		},
	});

	return {
		requestLocation: mutate,
		location: data,
		error,
		isLoading: isPending,
	};
};

export const useStoredUserLocation = () =>
	useQuery({
		queryKey: [USER_LOCATION_KEY],
		queryFn: async (): Promise<TLocation | null> => {
			const stored = await Store.getObject<StoredTLocation>("my-location");
			return stored ? toTLocation(stored) : null;
		},
	});
