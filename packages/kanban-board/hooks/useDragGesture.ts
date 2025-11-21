import { useState, useRef, useEffect } from "react";
import { Dimensions } from "react-native";
import { Gesture } from "react-native-gesture-handler";
import { runOnJS, useSharedValue, withSpring } from "react-native-reanimated";
import { DraggedCardProps } from "../types";

interface UseDragGestureProps {
  toColumnIndex: number;
  paginate: (to: "left" | "right" | "center") => void;
  onDragEndSuccess: (params: {
    fromColumnIndex: number;
    toColumnIndex: number;
    itemId: string;
  }) => void;
  onDrop: () => void;
}

export const useDragGesture = ({
  paginate,
  toColumnIndex,
  onDragEndSuccess,
  onDrop,
}: UseDragGestureProps) => {
  const SCREEN_WIDTH = Dimensions.get("screen").width;
  const [dragItem, setDragCard] = useState<DraggedCardProps | undefined>();
  const dragItemRef = useRef<DraggedCardProps | undefined>(undefined as DraggedCardProps | undefined);
  const toColumnIndexRef = useRef(toColumnIndex);
  const hasDragItem = useSharedValue(false);

  useEffect(() => {
    dragItemRef.current = dragItem;
    hasDragItem.value = !!dragItem?.id;
  }, [dragItem, hasDragItem]);

  useEffect(() => {
    toColumnIndexRef.current = toColumnIndex;
  }, [toColumnIndex]);

  const dragX = useSharedValue(0);
  const dragY = useSharedValue(0);

  const drop = () => {
    onDrop();

    const currentDragItem = dragItemRef.current;
    const currentToColumnIndex = toColumnIndexRef.current;

    if (currentDragItem) {
      if (currentDragItem.columnIndex !== currentToColumnIndex) {
        onDragEndSuccess({
          fromColumnIndex: currentDragItem.columnIndex,
          toColumnIndex: currentToColumnIndex,
          itemId: currentDragItem.id,
        });
      }

      setDragCard(undefined);
    }
  };

  const pan = Gesture.Pan()
    .manualActivation(true)
    .onTouchesMove((_: any, stateManager: any) => {
      'worklet';
      if (hasDragItem.value) {
        stateManager.activate();
      }
    })
    .onChange((event: any) => {
      dragX.value = event.translationX;
      dragY.value = event.translationY;

      if (event.absoluteX > SCREEN_WIDTH - 50) {
        runOnJS(paginate)("right");
      }

      if (event.absoluteX < 50) {
        runOnJS(paginate)("left");
      }
    })
    .onEnd(() => {
      dragX.value = withSpring(0, { duration: 1000 });
      dragY.value = withSpring(0, { duration: 1000 });
    })
    .onFinalize(() => {
      runOnJS(drop)();
    });

  return { pan, dragItem, setDragCard, dragX, dragY };
};

