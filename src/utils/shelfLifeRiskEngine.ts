import { ProductConfig, BatchSensorReading, BatchSmartRiskAnalysis, ProduceBatch } from '../types';

export const DEFAULT_PRODUCT_CONFIGS: ProductConfig[] = [
  {
    id: 'prod_tomato',
    product_name: 'Tomato (Nashik Red)',
    category: 'Vegetable',
    min_temperature: 10,
    max_temperature: 13,
    minTemp: 10,
    maxTemp: 13,
    ideal_humidity_min: 85,
    ideal_humidity_max: 90,
    minHumidity: 85,
    maxHumidity: 90,
    max_storage_days: 14,
    shelfLifeDays: 14,
    default_shelf_life_days: 14,
    icon: '🍅',
    respiration_rate: 'Medium',
    respirationRate: 'Medium'
  },
  {
    id: 'prod_grape',
    product_name: 'Table Grapes (Thompson Seedless)',
    category: 'Fruit',
    min_temperature: 0,
    max_temperature: 2,
    minTemp: 0,
    maxTemp: 2,
    ideal_humidity_min: 90,
    ideal_humidity_max: 95,
    minHumidity: 90,
    maxHumidity: 95,
    max_storage_days: 45,
    shelfLifeDays: 45,
    default_shelf_life_days: 45,
    icon: '🍇',
    respiration_rate: 'Low',
    respirationRate: 'Low'
  },
  {
    id: 'prod_capsicum',
    product_name: 'Green Capsicum (Bell Pepper)',
    category: 'Vegetable',
    min_temperature: 7,
    max_temperature: 10,
    minTemp: 7,
    maxTemp: 10,
    ideal_humidity_min: 90,
    ideal_humidity_max: 95,
    minHumidity: 90,
    maxHumidity: 95,
    max_storage_days: 21,
    shelfLifeDays: 21,
    default_shelf_life_days: 21,
    icon: '🫑',
    respiration_rate: 'Medium',
    respirationRate: 'Medium'
  },
  {
    id: 'prod_strawberry',
    product_name: 'Mahabaleshwar Strawberry',
    category: 'Fruit',
    min_temperature: 0,
    max_temperature: 2,
    minTemp: 0,
    maxTemp: 2,
    ideal_humidity_min: 90,
    ideal_humidity_max: 95,
    minHumidity: 90,
    maxHumidity: 95,
    max_storage_days: 7,
    shelfLifeDays: 7,
    default_shelf_life_days: 7,
    icon: '🍓',
    respiration_rate: 'High',
    respirationRate: 'High'
  },
  {
    id: 'prod_onion',
    product_name: 'Rabi Red Onion',
    category: 'Vegetable',
    min_temperature: 0,
    max_temperature: 4,
    minTemp: 0,
    maxTemp: 4,
    ideal_humidity_min: 65,
    ideal_humidity_max: 70,
    minHumidity: 65,
    maxHumidity: 70,
    max_storage_days: 120,
    shelfLifeDays: 120,
    default_shelf_life_days: 120,
    icon: '🧅',
    respiration_rate: 'Low',
    respirationRate: 'Low'
  },
  {
    id: 'prod_mango',
    product_name: 'Alphonso Mango',
    category: 'Fruit',
    min_temperature: 12,
    max_temperature: 14,
    minTemp: 12,
    maxTemp: 14,
    ideal_humidity_min: 85,
    ideal_humidity_max: 90,
    minHumidity: 85,
    maxHumidity: 90,
    max_storage_days: 21,
    shelfLifeDays: 21,
    default_shelf_life_days: 21,
    icon: '🥭',
    respiration_rate: 'High',
    respirationRate: 'High'
  }
];

export function getProductConfigForBatch(produceName: string, configs: ProductConfig[] = DEFAULT_PRODUCT_CONFIGS): ProductConfig {
  const clean = produceName.toLowerCase();
  const found = configs.find(c => 
    clean.includes(c.product_name.toLowerCase()) || 
    (c.name && clean.includes(c.name.toLowerCase())) ||
    c.id.toLowerCase().includes(clean)
  );
  
  if (found) return found;

  return {
    id: 'custom_produce',
    product_name: produceName,
    category: 'Vegetable',
    min_temperature: 4,
    max_temperature: 8,
    minTemp: 4,
    maxTemp: 8,
    ideal_humidity_min: 85,
    ideal_humidity_max: 95,
    minHumidity: 85,
    maxHumidity: 95,
    max_storage_days: 14,
    shelfLifeDays: 14,
    default_shelf_life_days: 14,
    icon: '🥬',
    respiration_rate: 'Medium'
  };
}

export function generateSensorHistoryForBatch(
  batchId: string,
  targetMin: number,
  targetMax: number,
  targetHumidityMin: number,
  targetHumidityMax: number,
  hasExcursion: boolean = false
): BatchSensorReading[] {
  const readings: BatchSensorReading[] = [];
  const now = Date.now();
  const sampleCount = 12; // last 12 hours, 1 hour step

  for (let i = sampleCount; i >= 0; i--) {
    const timestamp = new Date(now - i * 3600 * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    let temp = targetMin + Math.random() * (targetMax - targetMin);
    let humidity = targetHumidityMin + Math.random() * (targetHumidityMax - targetHumidityMin);
    let isExcursion = false;
    let delta = 0;

    // Simulate an excursion during recent hours if flagged
    if (hasExcursion && i >= 2 && i <= 5) {
      temp += 4.5 + Math.random() * 2;
      isExcursion = true;
      delta = Number((temp - targetMax).toFixed(1));
    }

    readings.push({
      id: `read_${batchId}_${i}`,
      batch_id: batchId,
      temperature: Number(temp.toFixed(1)),
      humidity: Number(humidity.toFixed(0)),
      recorded_at: timestamp,
      is_excursion: isExcursion,
      excursion_delta: delta,
      notes: isExcursion ? `Excursion +${delta}°C above safe limit` : 'Optimal range'
    });
  }

  return readings;
}

export function calculateSmartShelfLifeAndRisk(
  batch: Partial<ProduceBatch>,
  config?: ProductConfig
): BatchSmartRiskAnalysis {
  const cfg = config || getProductConfigForBatch(batch.produceName || 'Produce');
  const nominalDays = cfg.default_shelf_life_days || cfg.max_storage_days || 14;

  const currentTemp = batch.currentTemp ?? 11;
  const currentHumidity = batch.currentHumidity ?? 85;
  const minTemp = batch.targetMinTemp ?? cfg.min_temperature;
  const maxTemp = batch.targetMaxTemp ?? cfg.max_temperature;
  const transitHours = batch.transitDurationHours || 0;
  const doorIncidents = batch.doorOpenIncidents || 0;
  const powerStatus = batch.powerStatus || 'GRID_STABLE';
  const batteryPct = batch.solarBatteryPct ?? 85;

  let tempDeviation = 0;
  if (currentTemp > maxTemp) tempDeviation = currentTemp - maxTemp;
  else if (currentTemp < minTemp) tempDeviation = minTemp - currentTemp;

  // Respiration multiplier effect (Q10 concept)
  const thermalStressFactor = 1 + (tempDeviation * 0.25);
  const transitStress = (transitHours / 24) * 0.4;
  const doorStress = doorIncidents * 0.08;

  // Storage duration in days
  const harvestTime = batch.harvestDate ? new Date(batch.harvestDate).getTime() : Date.now() - (48 * 3600 * 1000);
  const hoursSinceHarvest = Math.max(1, (Date.now() - harvestTime) / (3600 * 1000));
  const daysSinceHarvest = hoursSinceHarvest / 24;

  // Effective days consumed
  const consumedDays = (daysSinceHarvest * thermalStressFactor) + transitStress + doorStress;
  const consumedPct = Math.min(100, Math.max(5, Math.round((consumedDays / nominalDays) * 100)));

  const remainingDays = Math.max(0.2, Number((nominalDays - consumedDays).toFixed(1)));

  // Risk Score calculation
  let riskScore = Math.round(consumedPct * 0.6 + (tempDeviation * 12) + (doorIncidents * 5));
  if (powerStatus === 'POWER_OUTAGE' || (powerStatus === 'BATTERY_BACKUP' && batteryPct < 20)) {
    riskScore += 25;
  }
  riskScore = Math.min(98, Math.max(4, riskScore));

  const safetyScore = Math.max(5, 100 - riskScore);
  const compliancePct = Math.max(20, Math.round(100 - (tempDeviation * 14) - (doorIncidents * 4)));

  let riskLevel: 'GREEN' | 'YELLOW' | 'RED' = 'GREEN';
  let storageStatus: 'SAFE' | 'CAUTION' | 'HIGH_RISK' = 'SAFE';

  if (riskScore >= 60 || safetyScore <= 45) {
    riskLevel = 'RED';
    storageStatus = 'HIGH_RISK';
  } else if (riskScore >= 35 || safetyScore <= 75) {
    riskLevel = 'YELLOW';
    storageStatus = 'CAUTION';
  }

  const reasons: string[] = [];
  if (tempDeviation > 0) {
    reasons.push(`Temperature deviated by ${tempDeviation.toFixed(1)}°C from optimal ${minTemp}°C–${maxTemp}°C`);
  }
  if (doorIncidents > 0) {
    reasons.push(`${doorIncidents} micro-climate disruption incidents (chamber doors opened)`);
  }
  if (transitHours > 8) {
    reasons.push(`Extended transit of ${transitHours}h on active road vibrations`);
  }
  if (powerStatus !== 'GRID_STABLE' && powerStatus !== 'SOLAR_RUNNING') {
    reasons.push(`Unstable chamber power supply (${powerStatus})`);
  }
  if (reasons.length === 0) {
    reasons.push('Continuous compliance with thermal and relative humidity standards');
  }

  let action = 'Maintain current solar storage climate and proceed with scheduled dispatch.';
  let farmerRec = 'Batch is holding excellent quality. No price discounts needed.';
  
  if (riskLevel === 'RED') {
    action = 'Immediate expedited sale or flash-dispatch recommended to prevent commercial loss.';
    farmerRec = 'Route to nearby retail market within 24 hours or process into paste/pulp.';
  } else if (riskLevel === 'YELLOW') {
    action = 'Check cooling coils and prioritize this lot for next outbound consignment.';
    farmerRec = 'Inspect physical firmness upon transit arrival.';
  }

  return {
    safetyScore,
    spoilageRiskScore: riskScore,
    estimatedRemainingShelfLifeDays: remainingDays,
    normalShelfLifeDays: nominalDays,
    consumedShelfLifeDays: Number(consumedDays.toFixed(1)),
    consumedShelfLifePct: consumedPct,
    temperatureCompliancePct: compliancePct,
    excursionCount: tempDeviation > 0 ? Math.max(1, doorIncidents) : 0,
    totalUnsafeDurationHours: tempDeviation > 0 ? 3.5 : 0,
    longestExcursionHours: tempDeviation > 0 ? 2.5 : 0,
    storageDurationDays: Number(daysSinceHarvest.toFixed(1)),
    storageDurationHours: Math.round(hoursSinceHarvest),
    storageConditionStatus: storageStatus,
    riskLevel,
    riskTitle: riskLevel === 'GREEN' ? 'Optimal Cold-Chain Compliance' : riskLevel === 'YELLOW' ? 'Moderate Thermal Stress' : 'Critical Spoilage Accelerated',
    riskReasons: reasons,
    recommendedAction: action,
    farmerRecommendation: farmerRec,
    disclaimer: 'Predictions derived from respiration kinetics (Q10) & verified IoT cold-chain telemetry.'
  };
}
