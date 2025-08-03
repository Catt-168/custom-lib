#!/usr/bin/env node

import { promises as fs } from "fs";
import path from "path";
import * as process from "process";

async function main() {
  const targetDir = process.cwd();
  const componentDir = path.join(targetDir, "components");
  const uiDir = path.join(componentDir, "ui");

  // Create directories if they don't exist
  await fs.mkdir(componentDir, { recursive: true });
  await fs.mkdir(uiDir, { recursive: true });

  // Read the template
  const template = `import * as React from "react"
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  ColumnDef,
  SortingState,
  getSortedRowModel,
  getPaginationRowModel,
  VisibilityState,
} from "@tanstack/react-table"

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  className?: string
  theadClassName?: string
  tbodyClassName?: string
  trClassName?: string
  tdClassName?: string
  thClassName?: string
}

export function DataTable<TData, TValue>({
  columns,
  data,
  className = "",
  theadClassName = "",
  tbodyClassName = "",
  trClassName = "",
  tdClassName = "",
  thClassName = "",
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    state: {
      sorting,
      columnVisibility,
    },
  })

  return (
    <div className={\'w-full \${className}\'}>
      <div className="rounded-md border">
        <table className="w-full caption-bottom text-sm">
          <thead className={\`[&_tr]:border-b \${theadClassName}\`}>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className={trClassName}>
                {headerGroup.headers.map((header) => {
                  return (
                    <th
                      key={header.id}
                      className={\`h-12 px-4 text-left align-middle font-medium text-muted-foreground \${thClassName}\`}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </th>
                  )
                })}
              </tr>
            ))}
          </thead>
          <tbody className={\`[&_tr:last-child]:border-0 \${tbodyClassName}\`}>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className={\`border-b transition-colors \${trClassName}\`}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className={\`p-4 align-middle \${tdClassName}\`}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}`;

  // Write the template to the target directory
  await fs.writeFile(path.join(uiDir, "data-table.tsx"), template);

  console.log(
    "✨ Generated data table component in components/ui/data-table.tsx"
  );
}

main().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});
