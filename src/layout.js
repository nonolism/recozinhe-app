import { useWindowDimensions } from 'react-native';

export const BREAKPOINTS = { medium: 600, expanded: 840, large: 1200 };
export const RAIL_WIDTH = 80;
export const MAX_CONTENT_WIDTH = 1200;

export function useLayout() {
  const { width, height } = useWindowDimensions();
  const windowClass =
    width >= BREAKPOINTS.large
      ? 'large'
      : width >= BREAKPOINTS.expanded
        ? 'expanded'
        : width >= BREAKPOINTS.medium
          ? 'medium'
          : 'compact';
  const rail = width >= BREAKPOINTS.medium;
  const twoPane = width >= BREAKPOINTS.expanded;
  const margin = rail ? 24 : 16;
  const available = width - (rail ? RAIL_WIDTH : 0) - margin * 2;
  const contentWidth = Math.min(available, MAX_CONTENT_WIDTH);
  return { width, height, windowClass, rail, twoPane, margin, contentWidth };
}

export function gridColumns(contentWidth, { minItem = 200, gap = 16, max = 5 } = {}) {
  return Math.max(2, Math.min(max, Math.floor((contentWidth + gap) / (minItem + gap))));
}

export function itemWidth(contentWidth, columns, gap = 16) {
  return Math.floor((contentWidth - gap * (columns - 1)) / columns);
}

export function pageStyle({ margin }, maxWidth = MAX_CONTENT_WIDTH) {
  maxWidth = maxWidth || MAX_CONTENT_WIDTH;
  return { paddingHorizontal: margin, width: '100%', maxWidth: maxWidth + margin * 2, alignSelf: 'center' };
}
