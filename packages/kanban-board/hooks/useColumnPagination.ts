// Simple throttle implementation
const throttle = <T extends (...args: any[]) => any>(
  func: T,
  wait: number,
  options?: { leading?: boolean; trailing?: boolean }
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout | null = null;
  let previous = 0;
  const { leading = true, trailing = true } = options || {};

  return function (this: any, ...args: Parameters<T>) {
    const now = Date.now();
    const remaining = wait - (now - previous);

    if (remaining <= 0 || remaining > wait) {
      if (previous === 0 && !leading) {
        previous = now;
        return;
      }
      if (timeout) {
        clearTimeout(timeout);
        timeout = null;
      }
      previous = now;
      func.apply(this, args);
    } else if (!timeout && trailing) {
      timeout = setTimeout(() => {
        previous = leading ? Date.now() : 0;
        timeout = null;
        func.apply(this, args);
      }, remaining);
    }
  };
};
import type Animated from "react-native-reanimated";
import { useSharedValue, type AnimatedRef } from "react-native-reanimated";

interface UseColumnPaginationProps {
  columnsHorizontalScrollRef: AnimatedRef<Animated.FlatList<any>>;
  constants: {
    edgeColumnOff: number;
    columnContainerWidth: number;
  };
}

export const useColumnPagination = ({
  columnsHorizontalScrollRef,
  constants,
}: UseColumnPaginationProps) => {
  const { edgeColumnOff, columnContainerWidth } = constants;

  const currentVisibleColumnIndex = useSharedValue(0);

  const updateCurrentColumnIndex = (columnIndex: number) => {
    currentVisibleColumnIndex.value = columnIndex;
  };

  const paginate = throttle(
    (to: "left" | "right" | "center") => {
      switch (to) {
        case "right":
          columnsHorizontalScrollRef.current?.scrollToOffset({
            offset:
              edgeColumnOff +
              currentVisibleColumnIndex.value * columnContainerWidth,
            animated: true,
          });
          break;

        case "center":
          columnsHorizontalScrollRef.current?.scrollToOffset({
            offset:
              edgeColumnOff +
              (currentVisibleColumnIndex.value - 1) * columnContainerWidth,
            animated: true,
          });
          break;

        case "left":
          columnsHorizontalScrollRef.current?.scrollToOffset({
            offset:
              edgeColumnOff +
              (currentVisibleColumnIndex.value - 2) * columnContainerWidth,
            animated: true,
          });
          break;
      }
    },
    1000,
    { leading: true, trailing: false }
  );

  return { paginate, updateCurrentColumnIndex };
};

