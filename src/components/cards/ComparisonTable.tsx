"use client";

interface ComparisonTableProps {
  data: {
    columns: string[];
    rows: string[][];
  };
}

export function ComparisonTable({ data }: ComparisonTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            {data.columns.map((col, i) => (
              <th
                key={i}
                className="text-left py-2.5 px-3 font-medium text-foreground first:pl-0"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row, i) => (
            <tr key={i} className="border-b border-border/50 last:border-0">
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`py-2.5 px-3 first:pl-0 ${
                    j === 0 ? "font-medium text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
