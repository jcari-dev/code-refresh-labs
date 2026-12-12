import type { ReactNode } from "react";
import type { Json } from "../runners/types.ts";

export function Stars({ count }: { count: number }) {
  return (
    <span className="whitespace-nowrap text-star" role="img" aria-label={`${count} of 3 stars`}>
      {"★".repeat(count)}
      {/* Empty stars are outlined, so filled and empty differ by shape as well as colour. */}
      <span className="text-muted">{"☆".repeat(3 - count)}</span>
    </span>
  );
}

function Code({ children }: { children: ReactNode }) {
  return <code className="rounded bg-chip px-1.5 py-0.5 font-mono text-[0.9em] text-body">{children}</code>;
}

/** Turns `backticks` in plain text into inline code. */
export function Prose({ text }: { text: string }) {
  return <>{text.split(/`([^`]+)`/).map((part, i) => (i % 2 ? <Code key={i}>{part}</Code> : part))}</>;
}

export function Rows({ rows }: { rows: Json[][] }) {
  if (!rows.length) return <p className="text-sm text-muted">No rows.</p>;
  return (
    <table className="w-full font-mono text-sm">
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className="border-t border-edge first:border-0">
            {r.map((v, j) => (
              <td key={j} className="px-2 py-1">
                {v === null ? "NULL" : String(v)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
