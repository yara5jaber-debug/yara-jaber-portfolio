'use client'

import { useState } from 'react'
import { usePrefs } from '@/components/PrefsProvider'
import {
  evaluateRbacMatrix,
  simRoles,
  simTicketStatuses,
  type SimAction,
  type SimRole,
  type SimTicketStatus,
} from '@/lib/lab-simulators'

export default function AccessControlLab() {
  const { t } = usePrefs()
  const copy = t.labSection.rbac

  const [role, setRole] = useState<SimRole>('agent')
  const [status, setStatus] = useState<SimTicketStatus>('in_progress')
  const [isOwner, setIsOwner] = useState(true)
  const [isAssigned, setIsAssigned] = useState(true)
  const [selectedAction, setSelectedAction] = useState<SimAction>('reply_public')

  const decisions = evaluateRbacMatrix({ role, status, isOwner, isAssigned })
  const activeDecision =
    decisions.find((d) => d.action === selectedAction) ?? decisions[0]

  return (
    <div className="lab-bench" aria-label={copy.label}>
      <div className="lab-bench-head">
        <p className="kicker lab-bench-kicker">{copy.label}</p>
      </div>

      <p className="lab-sim-disclaimer" role="note">
        {copy.disclaimer}
      </p>

      <div className="lab-controls-grid">
        <div className="lab-control-group">
          <span className="kicker lab-control-label">{copy.roleLabel}</span>
          <div className="lab-pills" role="group" aria-label={copy.roleLabel}>
            {simRoles.map((r) => (
              <button
                key={r}
                type="button"
                className="lab-pill"
                aria-pressed={role === r}
                onClick={() => setRole(r)}
              >
                {copy.roles[r]}
              </button>
            ))}
          </div>
        </div>

        <div className="lab-control-group">
          <span className="kicker lab-control-label">{copy.statusLabel}</span>
          <div className="lab-pills" role="group" aria-label={copy.statusLabel}>
            {simTicketStatuses.map((s) => (
              <button
                key={s}
                type="button"
                className="lab-pill"
                aria-pressed={status === s}
                onClick={() => setStatus(s)}
              >
                {copy.statuses[s]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {role !== 'manager' && (
        <div className="lab-context-switches">
          {role === 'customer' && (
            <button
              type="button"
              className="lab-pill"
              aria-pressed={isOwner}
              onClick={() => setIsOwner((v) => !v)}
            >
              {copy.ownerToggle}: {isOwner ? copy.yes : copy.no}
            </button>
          )}
          {role === 'agent' && (
            <button
              type="button"
              className="lab-pill"
              aria-pressed={isAssigned}
              onClick={() => setIsAssigned((v) => !v)}
            >
              {copy.assignedToggle}: {isAssigned ? copy.yes : copy.no}
            </button>
          )}
        </div>
      )}

      <div className="lab-control-group">
        <span className="kicker lab-control-label">{copy.matrixLabel}</span>
        <ul className="lab-rbac-list" aria-label={copy.matrixLabel}>
          {decisions.map((item) => {
            const selected = item.action === activeDecision.action
            return (
              <li key={item.action}>
                <button
                  type="button"
                  className={`lab-rbac-row${selected ? ' is-selected' : ''}`}
                  aria-pressed={selected}
                  onClick={() => setSelectedAction(item.action)}
                >
                  <span className="lab-rbac-action">{copy.actions[item.action]}</span>
                  <span className={`lab-badge ${item.allow ? 'is-pass' : 'is-fail'}`}>
                    {item.allow ? copy.allow : copy.deny}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="lab-predicate-box" aria-live="polite">
        <div className="lab-presets-head">
          <span className="kicker lab-control-label">{copy.predicateLabel}</span>
          <span className={`lab-badge ${activeDecision.allow ? 'is-pass' : 'is-fail'}`}>
            {activeDecision.allow ? copy.allow : copy.deny}
          </span>
        </div>
        <p className="lab-predicate-reason">{copy.rules[activeDecision.ruleId]}</p>
        <code className="lab-predicate-code" dir="ltr">
          {activeDecision.predicate}
        </code>
      </div>
    </div>
  )
}
