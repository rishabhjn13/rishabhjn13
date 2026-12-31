import { ArrowDown, ArrowUp, Trash2 } from "lucide-react";
import { Button } from "./Button";

/** Move up / move down / remove, for any editable list. */
export function RowActions({ index, length, onMove, onRemove }: { index: number; length: number; onMove: (to: number) => void; onRemove: () => void }) {
  return (
    <div className="flex shrink-0 justify-end">
      <Button variant="ghost" icon aria-label="Move up" disabled={index === 0} onClick={() => onMove(index - 1)}><ArrowUp className="size-4" /></Button>
      <Button variant="ghost" icon aria-label="Move down" disabled={index === length - 1} onClick={() => onMove(index + 1)}><ArrowDown className="size-4" /></Button>
      <Button variant="ghost" icon aria-label="Remove" onClick={onRemove}><Trash2 className="size-4" /></Button>
    </div>
  );
}
