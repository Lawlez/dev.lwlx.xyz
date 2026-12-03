/** Ruled list of steps — mono label, bold title, mono arrow-chain detail. Rows highlight on hover. */
export interface StageListProps {
  items: { label: string; title: string; detail?: string; suffix?: string; muted?: boolean }[];
}
export function StageList(props: StageListProps): JSX.Element;