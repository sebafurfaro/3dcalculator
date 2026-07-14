import { Button, ButtonGroup } from "@heroui/react";
import { Profile } from "./cards";

export const Header = () => {
  return (
    <div className="grid grid-cols-12 gap-4 items-center w-full my-4">
      <div className="col-span-2">
        <ButtonGroup variant="primary">
          <Button>Peso</Button>
          <Button>Dolar</Button>
        </ButtonGroup>
      </div>
      <Profile />
    </div>
  );
};
