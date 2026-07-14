import { Card } from "@heroui/react";

export function FinalPrice() {
  return (
    <Card>
      <Card.Header>Precio Final</Card.Header>
      <Card.Content>
        <div className="grid grid-cols-2">
          <span>Precio final</span>
          <span>ARS $0,0</span>
        </div>
      </Card.Content>
    </Card>
  );
}
