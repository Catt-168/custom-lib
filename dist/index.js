#!/usr/bin/env node
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// cli/index.ts
var import_fs = require("fs");
var import_path = __toESM(require("path"));
var process = __toESM(require("process"));
async function main() {
  const targetDir = process.cwd();
  const componentDir = import_path.default.join(targetDir, "components");
  const uiDir = import_path.default.join(componentDir, "ui");
  await import_fs.promises.mkdir(componentDir, { recursive: true });
  await import_fs.promises.mkdir(uiDir, { recursive: true });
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
    <div className={'w-full \${className}'}>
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
  await import_fs.promises.writeFile(import_path.default.join(uiDir, "data-table.tsx"), template);
  console.log(
    "\u2728 Generated data table component in components/ui/data-table.tsx"
  );
}
main().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});
