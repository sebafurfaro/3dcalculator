import { Card, Input } from "@heroui/react";

export function FixedExpenses() {
  return (
    <Card>
      <Card.Header>Gastos fijos</Card.Header>
      <Card.Content>
        <span>Precio Kwh</span>
        <Input placeholder="100" />
      </Card.Content>
    </Card>
  );
}
