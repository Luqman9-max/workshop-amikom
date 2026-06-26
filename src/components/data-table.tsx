import * as React from "react"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export type Column<T> = {
  header: React.ReactNode
  cell: (row: T) => React.ReactNode
  className?: string
  headClassName?: string
}

type DataTableProps<T> = {
  columns: Column<T>[]
  data: T[]
  getRowKey?: (row: T, index: number) => React.Key
  emptyMessage?: React.ReactNode
}

/**
 * Reusable, data-driven table built on the neo-brutal `ui/table` primitives.
 * Pass `columns` (header + cell renderer) and `data`; the markup stays here.
 */
export function DataTable<T>({
  columns,
  data,
  getRowKey,
  emptyMessage = "Tidak ada data",
}: Readonly<DataTableProps<T>>) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          {columns.map((column, index) => (
            <TableHead key={index} className={column.headClassName}>
              {column.header}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.length === 0 ? (
          <TableRow>
            <TableCell
              colSpan={columns.length}
              className="text-center text-muted-foreground"
            >
              {emptyMessage}
            </TableCell>
          </TableRow>
        ) : (
          data.map((row, rowIndex) => (
            <TableRow key={getRowKey ? getRowKey(row, rowIndex) : rowIndex}>
              {columns.map((column, colIndex) => (
                <TableCell key={colIndex} className={column.className}>
                  {column.cell(row)}
                </TableCell>
              ))}
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  )
}

export default DataTable
