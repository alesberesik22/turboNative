import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { KanbanColumn as KanbanColumnType, KanbanCard, DraggedCardProps } from "../../types";
import { DraggableCard } from "../DraggableCard";
import { styles } from "./styles";

export interface KanbanColumnProps {
  column: KanbanColumnType;
  columnIndex: number;
  columnWidth: number;
  dragItem?: DraggedCardProps;
  toColumnIndex: number;
  isItemInFocusedColumn: boolean;
  itemsVerticalScrollEnabled: boolean;
  setDragCard: (props: DraggedCardProps) => void;
  disableScroll: () => void;
  onAddCard?: (columnId: string) => void;
  onCardPress?: (card: KanbanCard) => void;
  priorityColors?: {
    high: string;
    medium: string;
    low: string;
  };
  renderCard?: (item: KanbanCard, isDragged?: boolean) => React.ReactNode;
  columnContainerStyle?: import("react-native").ViewStyle;
  columnContainerStyleOnDrag?: import("react-native").ViewStyle;
  columnHeaderStyle?: import("react-native").ViewStyle;
  columnPadding: number;
}

export const KanbanColumn: React.FC<KanbanColumnProps> = ({
  column,
  columnIndex,
  columnWidth,
  dragItem,
  toColumnIndex,
  isItemInFocusedColumn,
  itemsVerticalScrollEnabled,
  setDragCard,
  disableScroll,
  onAddCard,
  onCardPress,
  priorityColors,
  renderCard,
  columnContainerStyle,
  columnContainerStyleOnDrag,
  columnHeaderStyle,
  columnPadding,
}) => {
  const isPotentiallyBeingMoveTo =
    dragItem?.columnIndex !== undefined &&
    columnIndex !== dragItem.columnIndex &&
    toColumnIndex === columnIndex;

  const renderCardItem = ({ item }: { item: KanbanCard }) => {
    const isBeingDragged = dragItem?.id === item.id;

    return (
      <DraggableCard
        item={item}
        disableScroll={disableScroll}
        setDragCard={setDragCard}
        renderItem={renderCard}
        isDraggable={!dragItem && isItemInFocusedColumn}
        itemColumnIndex={columnIndex}
        isBeingDragged={isBeingDragged}
        priorityColors={priorityColors}
        onCardPress={onCardPress}
      />
    );
  };

  return (
    <View
      style={[
        {
          width: columnWidth,
          height: '100%',
          paddingHorizontal: columnPadding,
        },
      ]}
    >
      <View
        style={[
          columnContainerStyle || styles.column,
          {
            padding: columnPadding,
            flex: 1,
          },
          isPotentiallyBeingMoveTo ? (columnContainerStyleOnDrag || {}) : {},
        ]}
      >
      <View style={columnHeaderStyle || styles.columnHeader}>
        <View style={styles.columnHeaderLabel}>
          <Text style={styles.columnTitle}>{column.title}</Text>
          <View style={styles.columnCount}>
            <Text style={styles.columnCountText}>{column.cards.length}</Text>
          </View>
        </View>
        {onAddCard && (
          <TouchableOpacity
            style={styles.addCardButton}
            onPress={() => onAddCard(column.id)}
            activeOpacity={0.7}
          >
            <MaterialIcons name="add" size={24} color="#4A5568" />
          </TouchableOpacity>
        )}
      </View>
      <FlatList
        scrollEnabled={itemsVerticalScrollEnabled}
        data={column.cards}
        renderItem={renderCardItem}
        keyExtractor={(item) => item.id}
        extraData={isItemInFocusedColumn}
        initialNumToRender={columnIndex === 0 ? 8 : 3}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.columnContentContainer}
        style={{ flex: 1 }}
        nestedScrollEnabled={true}
      />
      </View>
    </View>
  );
};
