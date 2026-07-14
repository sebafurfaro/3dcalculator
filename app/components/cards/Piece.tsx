import { Button, Card, InputGroup, Label, TextField } from "@heroui/react";

export function Piece() {
  return (
    <Card>
      <Card.Header>Pieza</Card.Header>
      <Card.Content>
        <div className="border p-2 grid grid-cols-2 gap-4">
          <TextField className="w-full max-w-70" type="number">
            <Label>Precio/Kg</Label>
            <InputGroup>
              <InputGroup.Input className="w-full max-w-70" placeholder="0" />
            </InputGroup>
          </TextField>
          <TextField className="w-full max-w-70" type="number">
            <Label>Gramos</Label>
            <InputGroup>
              <InputGroup.Input className="w-full max-w-70" placeholder="0" />
            </InputGroup>
          </TextField>
        </div>
        <Button className="mt-4">Agregar filamento</Button>
        <div className="grid grid-cols-2 gap-4">
          <TextField className="w-full max-w-70" type="number">
            <Label>Horas</Label>
            <InputGroup>
              <InputGroup.Input className="w-full max-w-70" placeholder="0" />
            </InputGroup>
          </TextField>
          <TextField className="w-full max-w-70" type="number">
            <Label>Minutos</Label>
            <InputGroup>
              <InputGroup.Input className="w-full max-w-70" placeholder="0" />
            </InputGroup>
          </TextField>
        </div>
      </Card.Content>
    </Card>
  );
}
