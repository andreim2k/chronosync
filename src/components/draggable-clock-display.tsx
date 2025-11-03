"use client";

import { useRef } from "react";
import { useDrag, useDrop, XYCoord } from "react-dnd";
import { ClockDisplay } from "./clock-display";
import { cn } from "@/lib/utils";

const ItemTypes = {
  CARD: "card",
};

type DraggableClockDisplayProps = {
  timezone: string;
  initialTime: string;
  currentTzs: string[];
  index: number;
  moveCard: (dragIndex: number, hoverIndex: number) => void;
};

export function DraggableClockDisplay({
  timezone,
  initialTime,
  currentTzs,
  index,
  moveCard,
}: DraggableClockDisplayProps) {
  const ref = useRef<HTMLDivElement>(null);

  const [, drop] = useDrop({
    accept: ItemTypes.CARD,
    hover(item: { index: number }, monitor) {
      if (!ref.current) {
        return;
      }
      const dragIndex = item.index;
      const hoverIndex = index;

      if (dragIndex === hoverIndex) {
        return;
      }

      const hoverBoundingRect = ref.current?.getBoundingClientRect();
      const hoverMiddleY = (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
      const clientOffset = monitor.getClientOffset();
      const hoverClientY = (clientOffset as XYCoord).y - hoverBoundingRect.top;

      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) {
        return;
      }

      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) {
        return;
      }

      moveCard(dragIndex, hoverIndex);
      item.index = hoverIndex;
    },
  });

  const [{ isDragging }, drag] = useDrag({
    type: ItemTypes.CARD,
    item: () => {
      return { timezone, index };
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  drag(drop(ref));

  return (
    <div
      ref={ref}
      className={cn("cursor-move", isDragging ? "opacity-25" : "opacity-100")}
    >
      <ClockDisplay
        timezone={timezone}
        initialTime={initialTime}
        currentTzs={currentTzs}
      />
    </div>
  );
}
