export type BrandPreset = {
  id: 'beige' | 'wine' | 'cocoa' | 'night' | 'rose' | 'muted'
  hex: string
}

export const brandPresets: BrandPreset[] = [
  { id: 'beige', hex: '#F3E6D5' },
  { id: 'wine', hex: '#70152F' },
  { id: 'cocoa', hex: '#2D1C18' },
  { id: 'night', hex: '#1F1311' },
  { id: 'rose', hex: '#E08AA2' },
  { id: 'muted', hex: '#6A4D45' },
]

export function normalizeHex(value: string): string | null {
  const raw = value.trim().replace(/^#/, '')
  if (/^[0-9a-f]{3}$/i.test(raw)) {
    const expanded = raw
      .split('')
      .map((ch) => ch + ch)
      .join('')
    return `#${expanded.toUpperCase()}`
  }
  if (/^[0-9a-f]{6}$/i.test(raw)) {
    return `#${raw.toUpperCase()}`
  }
  return null
}

export function hexToRgb(hex: string): [number, number, number] | null {
  const norm = normalizeHex(hex)
  if (!norm) return null
  const r = Number.parseInt(norm.slice(1, 3), 16)
  const g = Number.parseInt(norm.slice(3, 5), 16)
  const b = Number.parseInt(norm.slice(5, 7), 16)
  return [r, g, b]
}

function linearizeChannel(channel255: number): number {
  const srgb = channel255 / 255
  return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4
}

export function relativeLuminance(hex: string): number | null {
  const rgb = hexToRgb(hex)
  if (!rgb) return null
  const [r, g, b] = rgb.map(linearizeChannel)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrastRatio(fgHex: string, bgHex: string): number | null {
  const lumA = relativeLuminance(fgHex)
  const lumB = relativeLuminance(bgHex)
  if (lumA === null || lumB === null) return null
  const lighter = Math.max(lumA, lumB)
  const darker = Math.min(lumA, lumB)
  return (lighter + 0.05) / (darker + 0.05)
}

export type ContrastEvaluation = {
  ratio: number
  aaNormal: boolean
  aaLarge: boolean
  aaaNormal: boolean
  aaaLarge: boolean
}

export function evaluateContrast(fgHex: string, bgHex: string): ContrastEvaluation | null {
  const ratio = contrastRatio(fgHex, bgHex)
  if (ratio === null) return null
  return {
    ratio,
    aaNormal: ratio >= 4.5,
    aaLarge: ratio >= 3,
    aaaNormal: ratio >= 7,
    aaaLarge: ratio >= 4.5,
  }
}

export type ClampEvaluation = {
  resolvedPx: number
  preferredPx: number
  clampedState: 'min' | 'fluid' | 'max'
  cssValue: string
}

export function evaluateClamp(
  minRem: number,
  vwCoef: number,
  maxRem: number,
  viewportPx: number,
): ClampEvaluation {
  const minPx = minRem * 16
  const maxPx = Math.max(minRem, maxRem) * 16
  const preferredPx = (vwCoef / 100) * viewportPx
  const resolvedPx = Math.min(maxPx, Math.max(minPx, preferredPx))
  const clampedState: ClampEvaluation['clampedState'] =
    preferredPx <= minPx ? 'min' : preferredPx >= maxPx ? 'max' : 'fluid'

  const safeMaxRem = Math.max(minRem, maxRem)
  return {
    resolvedPx,
    preferredPx,
    clampedState,
    cssValue: `clamp(${minRem.toFixed(2)}rem, ${vwCoef.toFixed(1)}vw, ${safeMaxRem.toFixed(2)}rem)`,
  }
}

export const simRoles = ['customer', 'agent', 'manager'] as const
export type SimRole = (typeof simRoles)[number]

export const simTicketStatuses = ['open', 'in_progress', 'resolved'] as const
export type SimTicketStatus = (typeof simTicketStatuses)[number]

export const simActions = [
  'read_ticket',
  'reply_public',
  'add_internal_note',
  'assign_agent',
  'close_ticket',
] as const
export type SimAction = (typeof simActions)[number]

export type SimRuleId =
  | 'customer_read_own'
  | 'customer_own_active'
  | 'customer_restricted'
  | 'agent_queue_read'
  | 'agent_assigned_ops'
  | 'agent_internal_notes'
  | 'agent_no_assign_or_close'
  | 'manager_full_audit'

export type SimContext = {
  role: SimRole
  isOwner: boolean
  isAssigned: boolean
  status: SimTicketStatus
  action: SimAction
}

export type SimDecision = {
  action: SimAction
  allow: boolean
  ruleId: SimRuleId
  predicate: string
}

export function evaluateRbacAction(ctx: SimContext): SimDecision {
  const { role, isOwner, isAssigned, status, action } = ctx

  if (role === 'manager') {
    return {
      action,
      allow: true,
      ruleId: 'manager_full_audit',
      predicate: "actor.role === 'manager' && workspace.active",
    }
  }

  if (role === 'customer') {
    if (action === 'read_ticket') {
      return isOwner
        ? {
            action,
            allow: true,
            ruleId: 'customer_read_own',
            predicate: "actor.role === 'customer' && ticket.customerId === actor.id",
          }
        : {
            action,
            allow: false,
            ruleId: 'customer_restricted',
            predicate: 'ticket.customerId !== actor.id',
          }
    }

    if (action === 'reply_public') {
      return isOwner && status !== 'resolved'
        ? {
            action,
            allow: true,
            ruleId: 'customer_own_active',
            predicate: "ticket.customerId === actor.id && ticket.status !== 'resolved'",
          }
        : {
            action,
            allow: false,
            ruleId: 'customer_restricted',
            predicate: !isOwner
              ? 'ticket.customerId !== actor.id'
              : "ticket.status === 'resolved'",
          }
    }

    return {
      action,
      allow: false,
      ruleId: 'customer_restricted',
      predicate: "actor.role === 'customer' && staffOnlyActions.includes(action)",
    }
  }

  // role === 'agent'
  if (action === 'read_ticket') {
    return {
      action,
      allow: true,
      ruleId: 'agent_queue_read',
      predicate: "actor.role === 'agent' && queue.visibleToAgents",
    }
  }

  if (action === 'add_internal_note') {
    return isAssigned
      ? {
          action,
          allow: true,
          ruleId: 'agent_internal_notes',
          predicate: "actor.role === 'agent' && ticket.assigneeId === actor.id",
        }
      : {
          action,
          allow: false,
          ruleId: 'agent_assigned_ops',
          predicate: 'ticket.assigneeId !== actor.id',
        }
  }

  if (action === 'reply_public') {
    return isAssigned && status !== 'resolved'
      ? {
          action,
          allow: true,
          ruleId: 'agent_assigned_ops',
          predicate: "ticket.assigneeId === actor.id && ticket.status !== 'resolved'",
        }
      : {
          action,
          allow: false,
          ruleId: 'agent_assigned_ops',
          predicate: !isAssigned
            ? 'ticket.assigneeId !== actor.id'
            : "ticket.status === 'resolved'",
        }
  }

  return {
    action,
    allow: false,
    ruleId: 'agent_no_assign_or_close',
    predicate: "action requires actor.role === 'manager'",
  }
}

export function evaluateRbacMatrix(ctx: Omit<SimContext, 'action'>): SimDecision[] {
  return simActions.map((action) => evaluateRbacAction({ ...ctx, action }))
}
