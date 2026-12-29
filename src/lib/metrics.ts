export const BLENDED_LABOR_RATE = 55;
export const FIXED_MONTHLY_OVERHEAD = 11600;
export const TOTAL_POD_CAPACITY_HOURS = 750;
export const TARGET_HOURLY_RATE = 130;

export interface PassiveSignalBreakdown {
  figmaEdits: number;
  driveRevisions: number;
  gitCommits: number;
  clientEmails: number;
  slackOrWaExchanges: number;
}

/**
 * Passive Effort Reconstruction (Zero Timesheets)
 * Weighted signal formula:
 * figma_edit_session * 1.2 + drive_doc_revision * 0.6 + github_commit_cluster * 1.5
 * + client_email_thread * 0.25 + slack_or_whatsapp_exchange * 0.15
 */
export function reconstructPassiveHours(signals: PassiveSignalBreakdown): number {
  const raw =
    signals.figmaEdits * 1.2 +
    signals.driveRevisions * 0.6 +
    signals.gitCommits * 1.5 +
    signals.clientEmails * 0.25 +
    signals.slackOrWaExchanges * 0.15;
  return Number(raw.toFixed(1));
}

export function calcEffectiveHourlyRate(fee: number, passiveHours: number): number {
  return Math.round(fee / Math.max(passiveHours, 1));
}

export function calcGrossMarginPct(
  fee: number,
  approvedChangeOrders: number,
  passiveHours: number,
  laborRate = BLENDED_LABOR_RATE
): number {
  const totalFee = fee + approvedChangeOrders;
  const laborCost = passiveHours * laborRate;
  return Number((((totalFee - laborCost) / Math.max(totalFee, 1)) * 100).toFixed(1));
}

export interface GateEvaluation {
  status: 'greenlit' | 'blocked';
  reason: string;
}

export function evaluateServiceGate(
  serviceAvgEffectiveRate: number,
  podProjectedUtilization30d: number,
  minGreenlitRateUsd: number,
  maxPodUtilizationPct: number,
  podLabel: string
): GateEvaluation {
  const rateOk = serviceAvgEffectiveRate >= minGreenlitRateUsd;
  const utilOk = podProjectedUtilization30d <= maxPodUtilizationPct;

  if (rateOk && utilOk) {
    return {
      status: 'greenlit',
      reason: `Floor passed: ≥ $${minGreenlitRateUsd}/hr & ≤ ${maxPodUtilizationPct}% load`,
    };
  }

  const reasons: string[] = [];
  if (!rateOk) {
    reasons.push(`$${serviceAvgEffectiveRate}/hr effective rate < $${minGreenlitRateUsd} floor`);
  }
  if (!utilOk) {
    reasons.push(`${podLabel} pod at ${podProjectedUtilization30d}% utilization (> ${maxPodUtilizationPct}%)`);
  }
  return {
    status: 'blocked',
    reason: `Blocked: ${reasons.join(' & ')}`,
  };
}

export interface GrowthProjection {
  newRetainers: number;
  projectedRevenue: number;
  projectedLaborCost: number;
  projectedNetProfit: number;
  projectedNetMarginPct: number;
  projectedUtilizationPct: number;
}

export function calcGrowthProjection(
  baselineRevenue: number,
  baselineDeliveryHours: number,
  newRetainers: number,
  retainerFee = 9000,
  retainerHours = 58
): GrowthProjection {
  const addedRevenue = newRetainers * retainerFee;
  const addedHours = newRetainers * retainerHours;
  const projectedRevenue = baselineRevenue + addedRevenue;
  const projectedHours = baselineDeliveryHours + addedHours;
  const projectedLaborCost = projectedHours * BLENDED_LABOR_RATE;
  const projectedNetProfit = projectedRevenue - projectedLaborCost - FIXED_MONTHLY_OVERHEAD;
  const projectedNetMarginPct = Number(
    ((projectedNetProfit / Math.max(projectedRevenue, 1)) * 100).toFixed(1)
  );
  const projectedUtilizationPct = Math.round(
    (projectedHours / TOTAL_POD_CAPACITY_HOURS) * 100
  );

  return {
    newRetainers,
    projectedRevenue,
    projectedLaborCost,
    projectedNetProfit,
    projectedNetMarginPct,
    projectedUtilizationPct,
  };
}
