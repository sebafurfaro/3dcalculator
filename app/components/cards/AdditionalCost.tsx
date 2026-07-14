import { Card } from "@heroui/react";

export function AdditionalCost() {
  return (
    <Card>
      <Card.Header>Costos Adicionales</Card.Header>
      <Card.Content>
        <div className="grid grid-cols-2">
          <span>Margen Error</span>
          <span>ARS $0,0</span>
          <span>Costo Producción</span>
          <span>ARS $0,0</span>
          <span>Insumos (fijo)</span>
          <span>ARS $0,0</span>
          <span>Total costos</span>
          <span>ARS $0,0</span>
        </div>
      </Card.Content>
    </Card>
  );
}
