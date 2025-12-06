import styles from "./RefreshButton.module.css";

export function RefreshButton({
	refetch,
	isFetching,
	text,
}: {
	refetch: () => void;
	isFetching: boolean;
	text?: string;
}) {
	return (
		<button
			className={styles.refreshButton}
			onClick={refetch}
			disabled={isFetching}
		>
			{isFetching ? "Refreshing..." : text || "Refresh"}
		</button>
	);
}
