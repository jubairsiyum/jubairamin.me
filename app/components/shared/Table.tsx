import { TableValueProps } from "@/types";

export default function Table({ value }: { value: TableValueProps }) {
  const { caption, table } = value;
  const tableContent = table?.rows;

  if (!tableContent || tableContent.length < 1) {
    return <p className="text-muted font-mono text-sm">Table data missing.</p>;
  }

  const [tableHeading, ...tableBody] = tableContent.map((t) => t.cells);

  if (!tableHeading || tableBody.length < 1) {
    return (
      <p className="text-muted font-mono text-sm">
        Table must have at least one row.
      </p>
    );
  }

  return (
    <div className="my-8 overflow-x-auto border-4 border-ink shadow-brutal-sm">
      <table className="w-full text-sm sm:text-base border-collapse bg-surface-elevated">
        {caption && (
          <caption className="text-base font-display font-black uppercase tracking-wider py-3 px-4 bg-surface-cream border-b-4 border-ink text-left text-ink">
            {caption}
          </caption>
        )}
        <thead className="bg-ink text-surface text-left">
          <tr>
            {tableHeading.map((heading, idx) => (
              <th
                key={`${heading}-${idx}`}
                scope="col"
                className="font-display font-black uppercase tracking-wider text-xs sm:text-sm px-4 py-3 border-r-2 border-surface/20 last:border-r-0"
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tableBody.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className="border-t-2 border-ink odd:bg-surface-elevated even:bg-surface-warm"
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={`${rowIndex}-${cellIndex}`}
                  className="px-4 py-3 border-r-2 border-ink/20 last:border-r-0 text-ink font-medium tabular-nums"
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
