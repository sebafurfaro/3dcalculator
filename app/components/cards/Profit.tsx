import { Card, Tabs } from "@heroui/react";

export function Profit() {
  return (
    <Card>
      <Card.Header>Ganancia</Card.Header>
      <Card.Content>
        <Tabs>
          <Tabs.ListContainer>
            <Tabs.List aria-label="Opciones de ganancia">
              <Tabs.Tab id="multiplier">
                Multiplicador
                <Tabs.Indicator />
              </Tabs.Tab>
              <Tabs.Tab id="percentage">
                Porcentaje
                <Tabs.Indicator />
              </Tabs.Tab>
            </Tabs.List>
          </Tabs.ListContainer>
          <Tabs.Panel className="pt-4" id="multiplier">
            <p>Configurar ganancia por multiplicador.</p>
          </Tabs.Panel>
          <Tabs.Panel className="pt-4" id="percentage">
            <p>Configurar ganancia por porcentaje.</p>
          </Tabs.Panel>
        </Tabs>
      </Card.Content>
    </Card>
  );
}
