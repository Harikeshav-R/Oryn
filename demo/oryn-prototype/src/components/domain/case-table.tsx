import { StatusBadge } from '@/components/domain/status-badge'
import { Button } from '@/components/ui/button'
import { rowClass, type TableDensity } from '@/components/ui/table-row'
import { Table, TableStateRow, Td, Th, type TableState, type TableStateCopy } from '@/components/ui/table'
import { INVOICE_CASES, JOB_ID, formatCents, type InvoiceCase } from '@/data/invoices'
import { STATUS_META } from '@/data/status'

/**
 * CMP-07 case table (DAT-02). Columns 120/184/100/100/240/80; amounts right-aligned and
 * tabular. Selection is presentation only: it moves a rail and `aria-current`, and never
 * reads or writes an outcome. Visible record details imply no approval.
 * Anchor `case-table`; a film selects a row by passing `selectedId`.
 */
const COLUMNS = [
  ['Invoice', 120, false],
  ['Supplier', 184, false],
  ['Amount', 100, true],
  ['PO', 100, false],
  ['Status', 240, false],
  ['Action', 80, false],
] as const

const STATE_COPY: Record<Exclude<TableState, 'ready'>, TableStateCopy> = {
  loading: { reason: 'Loading case records. No outcome is shown until records arrive.' },
  empty: { reason: 'No cases match the current filter.', action: { label: 'Clear filter' } },
  error: { reason: 'Case records could not be loaded. No outcome is implied.', action: { label: 'Reload records' } },
  unauthorized: { reason: 'Your current role cannot view these case records.', action: { label: 'Switch viewpoint' } },
}

export function CaseTable({
  rows = INVOICE_CASES,
  selectedId,
  onSelect,
  density = 'dense',
  state = 'ready',
  onRecover,
  frame = 0,
}: {
  rows?: readonly InvoiceCase[]
  selectedId?: string | null
  onSelect?: (invoice: string) => void
  density?: TableDensity
  state?: TableState
  onRecover?: () => void
  frame?: number
}) {
  const copy = state === 'ready' ? null : STATE_COPY[state]
  return (
    <Table data-anchor="case-table" aria-label={`${JOB_ID} invoice cases`} aria-rowcount={rows.length + 1}>
      <colgroup>
        {COLUMNS.map(([name, width]) => (
          <col key={name} style={{ width }} />
        ))}
      </colgroup>
      <thead>
        <tr>
          {COLUMNS.map(([name, , numeric]) => (
            <Th key={name} numeric={numeric}>
              {name}
            </Th>
          ))}
        </tr>
      </thead>
      <tbody>
        {state !== 'ready' && copy ? (
          <TableStateRow
            state={state}
            colSpan={COLUMNS.length}
            copy={copy.action ? { ...copy, action: { ...copy.action, onAction: onRecover } } : copy}
            frame={frame}
          />
        ) : (
          rows.map((row) => {
            const selected = row.invoice === selectedId
            return (
              <tr
                key={row.invoice}
                data-case={row.invoice}
                data-selected={selected ? 'true' : undefined}
                aria-current={selected ? 'true' : undefined}
                className={rowClass(density, selected)}
                onClick={() => onSelect?.(row.invoice)}
              >
                <Td>{row.invoice}</Td>
                <Td className="whitespace-nowrap">{row.supplier}</Td>
                <Td numeric>{formatCents(row.amountCents)}</Td>
                <Td>
                  {row.po ?? (
                    <>
                      <span aria-hidden="true">{'\u2014'}</span>
                      <span className="sr-only">No purchase order</span>
                    </>
                  )}
                </Td>
                <Td>
                  <span className="flex items-center gap-2">
                    <StatusBadge status={row.outcome} />
                    {row.qualifier && <span className="whitespace-nowrap">{row.qualifier}</span>}
                  </span>
                </Td>
                <Td>
                  <Button
                    variant="link"
                    onClick={() => onSelect?.(row.invoice)}
                    aria-label={`Open ${row.invoice}, ${STATUS_META[row.outcome].label}`}
                  >
                    Open
                  </Button>
                </Td>
              </tr>
            )
          })
        )}
      </tbody>
    </Table>
  )
}
