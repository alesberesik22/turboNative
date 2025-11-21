import React, { createRef, useRef } from "react";
import { type LayoutChangeEvent, Pressable, View, Text } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { KanbanCard, DraggedCardProps } from "../../types";
import { styles } from "./styles";

const DEFAULT_PRIORITY_COLORS = {
  high: "#FF5252",
  medium: "#FFC107",
  low: "#4CAF50",
};

export interface DraggableCardProps {
  item: KanbanCard;
  isDraggable: boolean;
  itemColumnIndex: number;
  renderItem?: (item: KanbanCard, isDragged?: boolean) => React.ReactNode;
  disableScroll: () => void;
  isBeingDragged: boolean;
  setDragCard: (props: DraggedCardProps) => void;
  priorityColors?: {
    high: string;
    medium: string;
    low: string;
  };
  onCardPress?: (card: KanbanCard) => void;
}

export const DraggableCard = React.memo<DraggableCardProps>(({
  item,
  setDragCard,
  renderItem,
  itemColumnIndex,
  isDraggable,
  disableScroll,
  isBeingDragged,
  priorityColors = DEFAULT_PRIORITY_COLORS,
  onCardPress,
}) => {
  if (!item) {
    return null;
  }

  const positionRef = useRef<{ x: number; y: number; width: number } | undefined>(undefined);
  const viewRef = createRef<View>();

  const priorityColor = item.priority ? priorityColors[item.priority] : item.color || "#e0e0e0";

  const onLongPress = () => {
    if (positionRef.current && isDraggable) {
      disableScroll();

      viewRef.current?.measureInWindow((x, y, width) => {
        setDragCard({
          props: item,
          width,
          x,
          y: y - 100,
          columnIndex: itemColumnIndex,
          id: item.id,
        });
      });
    }
  };

  const onLayout = (event: LayoutChangeEvent) => {
    event.currentTarget.measure((_x: number, _y: number, width: number, _height: number, pageX: number, pageY: number) => {
      positionRef.current = { x: pageX, y: pageY, width };
    });
  };

  const defaultCardContent = (
    <View
      style={[
        styles.card,
        {
          borderLeftWidth: 6,
          borderLeftColor: priorityColor,
          elevation: isBeingDragged ? 5 : 2,
        },
        isBeingDragged && styles.draggingCard,
      ]}
    >
      {/* Card Header */}
      <View style={styles.cardHeader}>
        <View style={styles.cardHeaderLeft}>
          <Text style={styles.cardTitle} numberOfLines={1}>
            {item.title}
          </Text>
          {item.description && (
            <Text style={styles.cardSubtitle} numberOfLines={1}>
              {item.description}
            </Text>
          )}
        </View>
        <View style={styles.cardHeaderRight}>
          {/* Drag Handle */}
          <View
            style={[
              styles.dragHandleContainer,
              { backgroundColor: priorityColor },
            ]}
          >
            <MaterialIcons name="drag-handle" size={20} color="#fff" />
          </View>
        </View>
      </View>

      {/* Card Content */}
      {item.description && (
        <View style={styles.cardContent}>
          <Text style={styles.cardDescription} numberOfLines={2}>
            {item.description}
          </Text>
        </View>
      )}
    </View>
  );

  return (
    <Pressable
      delayLongPress={200}
      style={{ opacity: isBeingDragged ? 0 : 1, marginVertical: 2 }}
      onLongPress={onLongPress}
      onLayout={onLayout}
      onPress={() => onCardPress?.(item)}
    >
      <View ref={viewRef}>
        {renderItem ? renderItem(item, isBeingDragged) : defaultCardContent}
      </View>
    </Pressable>
  );
});

DraggableCard.displayName = "DraggableCard";
