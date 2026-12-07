import { HEAL_AFFECTED, HEAL_AFFECTED_ROWS, HEAL_AFFECTED_TITLE, HEAL_CORRECTION_CARD, HEAL_CORRECTION_CONTEXT, HEAL_CORRECTION_FIELD, HEAL_CORRECTION_HEADER, HEAL_CORRECTION_OLD, HEAL_CORRECTION_RECORD, HEAL_CORRECTION_TAB, HEAL_INCIDENT_ID, HEAL_INCIDENT_POSTINGS } from './film2-heal-layout'
import { HEAL_TEXT, healAnchorVisible, type HealView } from './film2-heal-model'
import { anchored, at, within } from './geometry'

const CARD = 'rounded-lg bg-surface shadow-[inset_0_0_0_1px_var(--border)]'

export function Film2HealIncident({ frame, view }: { frame: number; view: HealView }) {
  const incident = view.screen === 'incident'
  const correction = view.screen === 'correction'
  const initials = HEAL_TEXT.priya.name.split(' ').map((part) => part[0]).join('')

  return (
    <>
      <div {...anchored('incident-id', HEAL_INCIDENT_ID, healAnchorVisible('incident-id', frame))} data-heal={incident ? 'incident' : undefined} className={CARD}>
        {incident && (
          <div className="px-5 py-3">
            <div className="flex items-center gap-4">
              <h2 className="type-section m-0">{HEAL_TEXT.incidentId}</h2>
              <span className="type-data rounded-full bg-surface-2 px-3 py-1 text-foreground"><span aria-hidden="true">‖</span> {HEAL_TEXT.incidentStatus}</span>
            </div>
            <p className="type-data m-0 mt-1 text-muted-foreground">{`${HEAL_TEXT.oldField} renamed to ${HEAL_TEXT.newField} and moved to ${HEAL_TEXT.newTab}.`}</p>
            <p data-stop-message className="type-data m-0 mt-1">{HEAL_TEXT.stopMessage}</p>
          </div>
        )}
      </div>
      {incident && (
        <div className={`${CARD} flex items-center justify-between px-6`} style={at(HEAL_INCIDENT_POSTINGS)}>
          <div><div className="type-card">Postings</div><div className="type-data mt-1 text-muted-foreground">Nothing posted</div></div>
          <span className="type-title font-mono">{HEAL_TEXT.postings}</span>
        </div>
      )}
      <div {...anchored('affected-invoices', HEAL_AFFECTED, healAnchorVisible('affected-invoices', frame))} className={CARD}>
        {incident && (
          <>
            <h2 className="type-section m-0 flex items-center" style={at(within(HEAL_AFFECTED, HEAL_AFFECTED_TITLE))}>Stopped invoices · next queue run</h2>
            {HEAL_TEXT.invoices.map((item, index) => (
              <div key={item.invoice} data-invoice={item.invoice} className="flex items-center gap-6 rounded-md bg-surface-2 px-4" style={at(within(HEAL_AFFECTED, HEAL_AFFECTED_ROWS[index]!))}>
                <div className="min-w-0 flex-1"><div className="type-card font-mono">{item.invoice}</div><div className="type-data mt-1 text-muted-foreground">{item.supplier} · {item.po}</div></div>
                <span className="type-card font-mono">{item.amount}</span>
                <span data-status="held" className="type-data w-20 text-right" style={{ opacity: view.heldOpacity }}><span aria-hidden="true">‖</span> {HEAL_TEXT.held}</span>
              </div>
            ))}
          </>
        )}
      </div>
      {correction && (
        <>
          <div data-heal="correction" className={CARD} style={at(HEAL_CORRECTION_CARD)}>
            <header className="flex items-center justify-between" style={at(within(HEAL_CORRECTION_CARD, HEAL_CORRECTION_HEADER))}>
              <h2 className="type-section m-0">{`Correction · ${HEAL_TEXT.incidentId}`}</h2>
              <div className="flex items-center gap-3"><span aria-hidden="true" className="type-data flex h-10 w-10 items-center justify-center rounded-full bg-surface-2 font-semibold shadow-[inset_0_0_0_1px_var(--border)]">{initials}</span><div><div className="type-card">{HEAL_TEXT.priya.name}</div><div className="type-data text-muted-foreground">{HEAL_TEXT.priya.title}</div></div></div>
            </header>
            <div className="flex items-center gap-4" style={at(within(HEAL_CORRECTION_CARD, HEAL_CORRECTION_OLD))}><span className="type-data w-28 text-muted-foreground">Old field</span><span className="type-card flex h-full flex-1 items-center rounded-md bg-surface-2 px-4">{HEAL_TEXT.oldField}</span></div>
            <div className="flex items-center gap-4" style={at(within(HEAL_CORRECTION_CARD, HEAL_CORRECTION_TAB))}><span className="type-data w-28 text-muted-foreground">Tab</span><span className="type-card flex h-full flex-1 items-center rounded-md bg-surface-2 px-4">{view.correction.filled && <span style={{ opacity: view.correction.opacity }}>{HEAL_TEXT.newTab}</span>}</span></div>
            {view.correction.filled && <div className="type-data flex items-center text-muted-foreground" style={{ ...at(within(HEAL_CORRECTION_CARD, HEAL_CORRECTION_RECORD)), opacity: view.correction.opacity }}>{`Recorded correction · ${HEAL_TEXT.priya.name}`}</div>}
          </div>
          <aside className={`${CARD} p-6`} style={at(HEAL_CORRECTION_CONTEXT)}>
            <h2 className="type-section m-0">What the agent saw</h2>
            <p data-stop-message className="type-body mt-4">{HEAL_TEXT.stopMessage}</p>
            <div className="type-data mt-6 flex justify-between"><span className="text-muted-foreground">Postings</span><span className="font-mono">{HEAL_TEXT.postings}</span></div>
          </aside>
        </>
      )}
      <div {...anchored('correction-field', HEAL_CORRECTION_FIELD, healAnchorVisible('correction-field', frame))} data-correction={correction ? (view.correction.filled ? 'filled' : 'empty') : undefined} className="flex items-center gap-4">
        {correction && <><span className="type-data w-28 text-muted-foreground">New field</span><span className={`type-card flex h-full flex-1 items-center rounded-md px-4 ${view.correction.filled ? 'bg-surface-2 shadow-[inset_0_0_0_1px_var(--border)]' : 'border border-dashed border-border'}`}>{view.correction.filled && <span style={{ opacity: view.correction.opacity }}>{HEAL_TEXT.newField}</span>}</span></>}
      </div>
    </>
  )
}
