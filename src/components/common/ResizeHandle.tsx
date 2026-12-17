import type { PointerEvent as ReactPointerEvent } from "react";

interface ResizeHandleProps {
  direction: "vertical" | "horizontal";
  onResize: (delta: number) => void;
}

export function ResizeHandle({ direction, onResize }: ResizeHandleProps) {
  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    let lastPos = direction === "vertical" ? e.clientX : e.clientY;

    const handleMove = (moveEvent: PointerEvent) => {
      const current =
        direction === "vertical" ? moveEvent.clientX : moveEvent.clientY;
      const delta = current - lastPos;
      if (delta !== 0) {
        onResize(delta);
        lastPos = current;
      }
    };

    const handleUp = () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      document.body.style.cursor = "";
    };

    document.body.style.cursor =
      direction === "vertical" ? "col-resize" : "row-resize";
    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
  };

  if (direction === "vertical") {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        onPointerDown={handlePointerDown}
        className="group relative z-20 w-1 shrink-0 cursor-col-resize bg-[#202024] transition-colors hover:bg-[#22c6e6]/70"
      />
    );
  }

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      onPointerDown={handlePointerDown}
      className="group relative z-20 h-1 shrink-0 cursor-row-resize bg-[#222226] transition-colors hover:bg-[#22c6e6]/70"
    />
  );
}
