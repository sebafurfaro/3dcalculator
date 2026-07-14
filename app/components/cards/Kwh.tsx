import { Card, InputGroup, Label, TextField } from "@heroui/react";

export const Kwh = () =>  {
  return (
    <Card>
      <Card.Header>Costos Fijos</Card.Header>
      <Card.Content>
          <TextField className="w-full max-w-70" type="number">
            <Label>Precio Kwh</Label>
            <InputGroup>
              <InputGroup.Input className="w-full max-w-70" placeholder="0" />
            </InputGroup>
          </TextField>
      </Card.Content>
    </Card>
  );
}
