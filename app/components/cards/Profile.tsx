import { Button, Card, Input } from "@heroui/react";

export function Profile() {
  return (
    <Card className="p-4 w-full col-span-10">
      <Card.Header>Perfil de impresión</Card.Header>
      <Card.Content>
        <Input placeholder="Ingrese el perfil de impresión" />
        <div className="flex items-center space-x-4">
          <Button>Guardar perfil</Button>
          <Button>Cargar perfil</Button>
        </div>
      </Card.Content>
    </Card>
  );
}
