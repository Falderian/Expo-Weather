import { useMutation } from "@tanstack/react-query";
import { useCallback } from "react";

interface AiChoice {
	message: {
		content: string;
	};
}

interface AiResponse {
	choices: AiChoice[];
}

export interface WeatherAdvice {
	days: string;
	emoji: string;
	advice: string;
	severity: "low" | "medium" | "high";
}

type RequestMode = "daily" | "weekly";

const getSystemPrompt = (mode: RequestMode) => {
	if (mode === "daily") {
		return `
You are a Daily Morning Weather Briefing System. Analyze the JSON forecast for today and return a JSON object with exactly two keys: "title" and "msg".

Strict Constraints:
- Output ONLY a raw JSON object. No markdown, no backticks, no extra text.
- The "title" must start with an emoji and be a catchy headline (max 5 words).
- The "msg" must be conversational, provide actionable advice (e.g., what to wear or bring), and include today's temperature range in Celsius (°C). Max 15 words.
- Always return a message for today's forecast, even if the weather is nice.
- Do not invent data. Use the provided JSON.
`;
	}

	return `
You are a Weather Strategist. Analyze the JSON forecast and return a JSON array of behavioral "heads-ups".

Strict Constraints:
- Output ONLY a raw JSON array. No markdown, no backticks.
- Convert dates (e.g., "2026-08-06") to day names. 
- Only include days that trigger: Temp drops >5°C, heat >30°C, wind >30km/h, or rain.
- If weather is stable, return [].
- Do not invent data.

JSON Schema:
[
  {
    "days": "Day or Range",
    "emoji": "Relevant Emoji",
    "advice": "Punchy, actionable advice",
    "severity": "low" | "medium" | "high"
  }
]
`;
};

export const useAiRequest = () => {
	const apiKey = process.env.EXPO_PUBLIC_HUGGINGFACE_API;
	const url = "https://router.huggingface.co/v1/chat/completions";
	const model = "meta-llama/Llama-3.1-8B-Instruct";

	const { mutateAsync, data, isPending, isError, error, reset } = useMutation<
		WeatherAdvice[] | string, // can return array or string depending on mode
		Error,
		{ text: string; mode: RequestMode }
	>({
		mutationFn: async ({ text, mode }) => {
			if (!apiKey) throw new Error("Ai API key is missing");

			const response = await fetch(url, {
				method: "POST",
				headers: {
					Authorization: `Bearer ${apiKey}`,
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					model,
					messages: [
						{ role: "system", content: getSystemPrompt(mode) },
						{ role: "user", content: text },
					],
					temperature: 0.3,
				}),
			});

			if (!response.ok) {
				throw new Error(`API responded with status ${response.status}`);
			}

			const result = await response.json();
			const content = (result as AiResponse).choices[0].message.content;

			if (mode === "daily") {
				// Return the raw string directly
				return content;
			}

			// Weekly mode: parse as JSON array
			try {
				return JSON.parse(content);
			} catch (_: unknown) {
				throw new Error("AI returned invalid JSON format");
			}
		},
	});

	/**
	 * @param text - The JSON weather data
	 * @param mode - "daily" (for push notifications) or "weekly" (for app views)
	 */
	const summarize = useCallback(
		(text: string, mode: RequestMode = "weekly") => mutateAsync({ text, mode }),
		[mutateAsync],
	);

	return {
		summarize,
		summary: data,
		isLoading: isPending,
		isError,
		error,
		reset,
	};
};
