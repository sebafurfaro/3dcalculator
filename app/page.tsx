import { Button, ButtonGroup, Card, Input, TextField, Label, InputGroup, Tabs } from "@heroui/react";
import { Header } from "./components/Header";
import { BaseCost } from "./components/Cards/BaseCost";
import { Kwh } from "./components/cards/Kwh";
import { Piece, Printer, Profit } from "./components/cards";

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-slate-50 p-4 text-slate-800">
      <Header />
      <div className="flex flex-col lg:flex-row lg:space-x-4 space-y-4">
        <div className="flex flex-col space-y-4 w-full lg:w-1/2">
          <Kwh />
          <Printer />
          <Piece />
          <Profit />
        </div>
        <div className="flex flex-col space-y-4 w-full lg:w-1/2">
        </div>
          <BaseCost />
      </div>
    </main>
  );
}
