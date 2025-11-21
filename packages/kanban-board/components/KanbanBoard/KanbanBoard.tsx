import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  Dimensions,
  View,
  Text,
} from "react-native";
import { GestureDetector } from "react-native-gesture-handler";
import Animated, {
  interpolate,
  useAnimatedRef,
  useAnimatedStyle,
} from "react-native-reanimated";
import { KanbanColumn as KanbanColumnType } from "../../types";
import { KanbanColumn } from "../KanbanColumn";
import { useColumnPagination } from "../../hooks/useColumnPagination";
import { useDragGesture } from "../../hooks/useDragGesture";
import { styles } from "./styles";
import { styles as cardStyles } from "../DraggableCard/styles";

const SCREEN_WIDTH = Dimensions.get("screen").width;

export interface KanbanBoardProps {
  columns: KanbanColumnType[];
  onCardMove?: (cardId: string, fromColumnId: string, toColumnId: string) => void;
  onCardPress?: (card: import("../../types").KanbanCard) => void;
  onAddCard?: (columnId: string) => void;
  priorityColors?: {
    high: string;
    medium: string;
    low: string;
  };
  renderCard?: (card: import("../../types").KanbanCard, isDragged?: boolean) => React.ReactNode;
  columnWidth?: number;
  gapBetweenColumns?: number;
  containerStyle?: import("react-native").ViewStyle;
  contentContainerStyle?: import("react-native").ViewStyle;
  columnHeaderStyle?: import("react-native").ViewStyle;
  columnContainerStyle?: import("react-native").ViewStyle;
  columnContainerStyleOnDrag?: import("react-native").ViewStyle;
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  columns: initialColumns,
  onCardMove,
  onCardPress,
  onAddCard,
  priorityColors = {
    high: "#FF5252",
    medium: "#FFC107",
    low: "#4CAF50",
  },
  renderCard,
  columnWidth,
  gapBetweenColumns = 12,
  containerStyle,
  contentContainerStyle,
  columnHeaderStyle,
  columnContainerStyle,
  columnContainerStyleOnDrag,
}) => {
  const [columns, setColumns] = useState<KanbanColumnType[]>(initialColumns);
  const [toColumnIndex, setToColumnIndex] = useState(0);

  const columnContainerWidth = columnWidth ?? SCREEN_WIDTH * 0.85;
  const scrollTriggerWidth = SCREEN_WIDTH * 0.3;
  const edgeColumnOff = columnContainerWidth * 1.5 - SCREEN_WIDTH * 0.5;
  const marginAlign = (SCREEN_WIDTH - columnContainerWidth) / 2;

  const constants = {
    columnContainerWidth,
    scrollTriggerWidth,
    edgeColumnOff,
    marginAlign,
  };

  const columnPadding = gapBetweenColumns;
  const columnsHorizontalScrollRef = useAnimatedRef<Animated.FlatList<KanbanColumnType>>();
  const itemsVerticalScrollEnabledRef = useRef(true);

  const disableScroll = useCallback(() => {
    itemsVerticalScrollEnabledRef.current = false;
    columnsHorizontalScrollRef.current?.setNativeProps({
      scrollEnabled: false,
    });
  }, []);

  const enableScrollers = useCallback(() => {
    columnsHorizontalScrollRef.current?.setNativeProps({ scrollEnabled: true });
    itemsVerticalScrollEnabledRef.current = true;
  }, []);

  const { paginate, updateCurrentColumnIndex } = useColumnPagination({
    columnsHorizontalScrollRef,
    constants,
  });

  const handleDragEnd = useCallback(
    (params: { fromColumnIndex: number; toColumnIndex: number; itemId: string }) => {
      const fromColumn = columns[params.fromColumnIndex];
      const toColumn = columns[params.toColumnIndex];

      if (!fromColumn || !toColumn) return;

      setColumns((prevColumns) => {
        const newColumns = prevColumns.map((col) => ({ ...col, cards: [...col.cards] }));

        const cardIndex = newColumns[params.fromColumnIndex].cards.findIndex(
          (c) => c.id === params.itemId
        );

        if (cardIndex === -1) return newColumns;

        const [card] = newColumns[params.fromColumnIndex].cards.splice(cardIndex, 1);
        newColumns[params.toColumnIndex].cards.push(card);

        return newColumns;
      });

      if (onCardMove) {
        onCardMove(params.itemId, fromColumn.id, toColumn.id);
      }
    },
    [columns, onCardMove]
  );

  const { pan, dragItem, setDragCard, dragX, dragY } = useDragGesture({
    paginate,
    toColumnIndex,
    onDrop: enableScrollers,
    onDragEndSuccess: handleDragEnd,
  });

  useEffect(() => {
    setColumns(initialColumns);
  }, [initialColumns]);

  useEffect(() => {
    // Scroll to first column on mount
    setTimeout(() => {
      if (columnsHorizontalScrollRef.current && columns.length > 0) {
        columnsHorizontalScrollRef.current.scrollToOffset({
          offset: 0,
          animated: false,
        });
      }
    }, 100);
  }, [columns.length]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      position: "absolute" as const,
      top: dragItem?.y || 0,
      left: dragItem?.x || 0,
      width: dragItem?.width || 0,
      transform: [
        { translateY: dragY.value },
        { translateX: dragX.value },
        {
          rotate:
            interpolate(
              dragX.value,
              [-scrollTriggerWidth, 0, scrollTriggerWidth],
              [12, 0, 12],
              "extend"
            ) + "deg",
        },
        {
          scale: interpolate(
            dragX.value,
            [-scrollTriggerWidth, 0, scrollTriggerWidth],
            [1.12, 1, 1.12],
            "extend"
          ),
        },
      ],
    };
  }, [dragItem, dragX, dragY, scrollTriggerWidth]);

  const renderColumn = ({
    item: columnData,
    index: i,
  }: {
    item: KanbanColumnType;
    index: number;
  }) => {
    if (!columnData) {
      return null;
    }

    const isItemInFocusedColumn = i === toColumnIndex;

    return (
      <View style={{ width: columnContainerWidth }}>
        <KanbanColumn
          column={columnData}
          columnIndex={i}
          columnWidth={columnContainerWidth}
          dragItem={dragItem}
          toColumnIndex={toColumnIndex}
          isItemInFocusedColumn={isItemInFocusedColumn}
          itemsVerticalScrollEnabled={itemsVerticalScrollEnabledRef.current}
          setDragCard={setDragCard}
          disableScroll={disableScroll}
          onAddCard={onAddCard}
          onCardPress={onCardPress}
          priorityColors={priorityColors}
          renderCard={renderCard}
          columnContainerStyle={columnContainerStyle}
          columnContainerStyleOnDrag={columnContainerStyleOnDrag}
          columnHeaderStyle={columnHeaderStyle}
          columnPadding={columnPadding}
        />
      </View>
    );
  };

  const onMomentumScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const columnIndex =
      event.nativeEvent.contentOffset.x === 0
        ? 0
        : Math.round(
            (event.nativeEvent.contentOffset.x + marginAlign) / columnContainerWidth
          );

    updateCurrentColumnIndex(columnIndex);
    setToColumnIndex(columnIndex);
  };

  if (!columns || columns.length === 0) {
    return (
      <View style={containerStyle || styles.container}>
        <Text>No columns available</Text>
      </View>
    );
  }

  return (
    <GestureDetector gesture={pan}>
      <View style={containerStyle || styles.container}>
        <Animated.FlatList
          ref={columnsHorizontalScrollRef}
          horizontal
          pagingEnabled={false}
          snapToInterval={columnContainerWidth}
          snapToAlignment={"center"}
          decelerationRate={"fast"}
          onMomentumScrollEnd={onMomentumScrollEnd}
          data={columns}
          renderItem={renderColumn}
          contentContainerStyle={[
            contentContainerStyle || styles.scrollContent,
          ]}
          style={{ flex: 1 }}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          removeClippedSubviews={false}
        />
        {dragItem?.props && (
          <Animated.View style={[animatedStyle, cardStyles.floatingCard]}>
            {renderCard ? (
              renderCard(dragItem.props, true)
            ) : (
              <View
                style={[
                  cardStyles.card,
                  dragItem.props.color && {
                    borderLeftColor: dragItem.props.color,
                    borderLeftWidth: 4,
                  },
                ]}
              >
                <Text style={cardStyles.cardTitle}>{dragItem.props.title}</Text>
                {dragItem.props.description && (
                  <Text style={cardStyles.cardDescription}>
                    {dragItem.props.description}
                  </Text>
                )}
              </View>
            )}
          </Animated.View>
        )}
      </View>
    </GestureDetector>
  );
};
