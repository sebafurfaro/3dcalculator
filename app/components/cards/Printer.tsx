import { Card, InputGroup, Label, TextField } from "@heroui/react";

export const Printer = () => {
  return (
    <Card>
      <Card.Header>Impresora</Card.Header>
      <Card.Content>
        <div className="grid grid-cols-2 grid-rows-2 gap-4">
          <TextField className="w-full max-w-70" type="number">
            <Label>Consumo real por hora (W)</Label>
            <InputGroup>
              <InputGroup.Input className="w-full max-w-70" placeholder="0" />
            </InputGroup>
          </TextField>
          <TextField className="w-full max-w-70" type="number">
            <Label>Desgaste máquina (horas)</Label>
            <InputGroup>
              <InputGroup.Input className="w-full max-w-70" placeholder="0" />
            </InputGroup>
          </TextField>
          <TextField className="w-full max-w-70" type="number">
            <Label>Precio repuestos</Label>
            <InputGroup>
              <InputGroup.Input className="w-full max-w-70" placeholder="0" />
            </InputGroup>
          </TextField>
          <TextField className="w-full max-w-70" type="number">
            <Label>% de margen de error</Label>
            <InputGroup>
              <InputGroup.Input className="w-full max-w-70" placeholder="0" />
            </InputGroup>
          </TextField>
        </div>
      </Card.Content>
    </Card>
  );
}
