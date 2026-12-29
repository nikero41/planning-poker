"use client";

import { toast } from "sonner";

import { Button } from "@/components/ui/Button";

export const PasteFromClipboardButton = ({
	addStory,
	loading,
}: {
	addStory: (storyTitle: string) => void;
	loading: boolean;
}) => {
	const handlePasteFromClipboard = async () => {
		let result: string;
		try {
			result = await navigator.clipboard.readText();
		} catch {
			toast.error(
				"Unable to read the clipboard. Check your browser permissions.",
			);
			return;
		}

		result.split("\n").forEach(addStory);
	};

	return (
		<Button
			variant="secondary"
			className="w-full"
			disabled={loading}
			onClick={handlePasteFromClipboard}
		>
			Paste from clipboard
		</Button>
	);
};
