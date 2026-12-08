import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";

import type { PreviewItem } from "../api/client";

export type PreviewSortKey = "name" | "kind" | "size";
export type PreviewSortDir = "asc" | "desc";

export function comparePreviewItems(
  a: PreviewItem,
  b: PreviewItem,
  key: PreviewSortKey,
): number {
  if (key === "name") {
    return a.name.localeCompare(b.name, "zh-CN", {
      numeric: true,
      sensitivity: "base",
    });
  }
  if (key === "kind") {
    const rank = (item: PreviewItem) =>
      item.kind === "drive#folder" ? 0 : item.is_video ? 1 : 2;
    return rank(a) - rank(b);
  }
  const aFolder = a.kind === "drive#folder";
  const bFolder = b.kind === "drive#folder";
  if (aFolder !== bFolder) return aFolder ? 1 : -1;
  return (a.size ?? 0) - (b.size ?? 0);
}

export function PreviewSortHeader({
  label,
  active,
  dir,
  onClick,
}: {
  label: string;
  active: boolean;
  dir: PreviewSortDir;
  onClick: () => void;
}) {
  const Icon = active ? (dir === "asc" ? ArrowUp : ArrowDown) : ArrowUpDown;
  return (
    <button
      type="button"
      className={`sort-header${active ? " is-active" : ""}`}
      onClick={onClick}
      aria-sort={active ? (dir === "asc" ? "ascending" : "descending") : "none"}
    >
      {label}
      <Icon size={12} aria-hidden />
    </button>
  );
}
