import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { KanbanBoard, KanbanColumn } from "@repo/kanban-board";
import { useTheme } from "react-native-paper";

const initialColumns: KanbanColumn[] = [
  {
    id: "todo",
    title: "To Do",
    cards: [
      {
        id: "1",
        title: "Design new feature",
        description: "Create mockups for the new dashboard with user feedback integration",
        priority: "high" as const,
      },
      {
        id: "2",
        title: "Review PR #123",
        description: "Check the implementation details and test edge cases",
        priority: "medium" as const,
      },
      {
        id: "3",
        title: "Update documentation",
        description: "Add examples to the API docs and improve clarity",
        priority: "low" as const,
      },
    ],
  },
  {
    id: "in-progress",
    title: "In Progress",
    cards: [
      {
        id: "4",
        title: "Implement authentication",
        description: "Add OAuth2 support with refresh token handling",
        priority: "high" as const,
      },
      {
        id: "5",
        title: "Fix bug #456",
        description: "Resolve memory leak in component lifecycle",
        priority: "medium" as const,
      },
    ],
  },
  {
    id: "review",
    title: "Review",
    cards: [
      {
        id: "6",
        title: "Code review",
        description: "Review team member's changes and provide feedback",
        priority: "medium" as const,
      },
    ],
  },
  {
    id: "done",
    title: "Done",
    cards: [
      {
        id: "7",
        title: "Deploy to production",
        description: "Release v1.2.0 with all new features",
        priority: "high" as const,
      },
      {
        id: "8",
        title: "Write tests",
        description: "Add unit tests for utility functions",
        priority: "low" as const,
      },
    ],
  },
];

export default function KanbanPage() {
  const theme = useTheme();
  const [columns, setColumns] = useState<KanbanColumn[]>(initialColumns);

  const handleCardMove = (cardId: string, fromColumnId: string, toColumnId: string) => {
    
    setColumns((prevColumns) => {
      // Create a deep copy to avoid mutating the previous state
      const newColumns = prevColumns.map((col) => ({
        ...col,
        cards: [...col.cards],
      }));

      // Find the column indices
      const fromColumnIndex = newColumns.findIndex((col) => col.id === fromColumnId);
      const toColumnIndex = newColumns.findIndex((col) => col.id === toColumnId);

      if (fromColumnIndex === -1 || toColumnIndex === -1) {
        console.warn('Column not found', { fromColumnId, toColumnId });
        return prevColumns;
      }

      // Find the card in the source column
      const cardIndex = newColumns[fromColumnIndex].cards.findIndex((c) => c.id === cardId);
      if (cardIndex === -1) {
        console.warn('Card not found in source column', { cardId, fromColumnId });
        return prevColumns;
      }

      // Remove the card from source column
      const [card] = newColumns[fromColumnIndex].cards.splice(cardIndex, 1);
      
      // Add the card to the target column (at the end for now)
      // TODO: Support insert position for reordering
      newColumns[toColumnIndex].cards.push(card);

      return newColumns;
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <KanbanBoard
        columns={columns}
        onCardMove={handleCardMove}
        renderCard={(card)=>(
            <View style={{ backgroundColor: "red", padding: 10, borderRadius: 10 }}>
              <Text style={{ color: "white" }}>{card.title}</Text>
            </View>
        )}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

