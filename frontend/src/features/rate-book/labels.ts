export const chargeMethodLabels: Record<string, string> = {
  Fixed: 'Monto fijo',
  PerThousandLabels: 'Por millar de etiquetas',
  PerNetSquareMeter: 'Por m² neto',
  PerBillableSquareMeter: 'Por m² facturable',
  PercentOfMaterialCost: '% del material',
  PercentOfLinesCost: '% del costo de líneas',
  PercentOfDirectSubtotal: '% del subtotal directo',
}

export const isPercentMethod = (method: string) => method.startsWith('Percent')
