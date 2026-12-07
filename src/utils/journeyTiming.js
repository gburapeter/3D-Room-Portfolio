export const VINYL_SPIN_START = 8.033;

// The deployed Drei scroll chart has 22 input pages and moves its HTML layer by 21.
export const INPUT_PAGES = 22;
export const PAPER_TRAVEL = INPUT_PAGES - 1;
export const PAPER_START = 15.2;

export function scrollForPaperTop(top, height) {
	return (PAPER_START * height - top) * INPUT_PAGES / PAPER_TRAVEL;
}
