export interface KanbanCard {
  id: string;
  title: string;
  description?: string;
  color?: string;
  priority?: 'high' | 'medium' | 'low';
}

export interface KanbanColumn {
  id: string;
  title: string;
  cards: KanbanCard[];
}

export interface DraggingCard {
  card: KanbanCard;
  columnId: string;
  x: number;
  y: number;
}

export interface DraggedCardProps {
  id: string;
  y: number;
  x: number;
  width: number;
  props: KanbanCard;
  columnIndex: number;
}

