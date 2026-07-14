import { Card } from "@heroui/react";

export function BaseCost() {
  return (
    <Card>
      <Card.Header>Costo Base</Card.Header>
      <Card.Content>
        <div className="grid grid-cols-2">
          <span>Material</span>
          <span>ARS $0,0</span>
          <span>Electricidad</span>
          <span>ARS $0,0</span>
          <span>Desgaste</span>
          <span>ARS $0,0</span>
        </div>
      </Card.Content>
    </Card>
  );
}
