import { Trophy, User2, X } from "lucide-react";
import { Card, CardAction, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Button } from "./ui/button";
import type { FC } from "react";

type CardPlayerProps = {
  name: string;
  count: number;
  isEliminated?: boolean;
  onVictory: () => void;
  onEliminated: () => void;
}

export const CardPlayer: FC<CardPlayerProps> = ({name, count = 0, isEliminated = false, onEliminated, onVictory}) => {
  return (
    <Card className={`min-w-48 h-full ${isEliminated ? 'bg-red-900' : ''}`}>
      <CardHeader className="flex flex-row items-center">
        <User2 />
        <p className="text-lg">{name}</p>
      </CardHeader>
      <CardContent className="flex-1">
        {isEliminated && <p className="font-bold pb-2 mb-2 border-b-2">Eliminado dessa partida</p>}
        <p className="font-bold">Vitórias: {count}</p>
      </CardContent>
      <CardFooter>
        <CardAction className="flex flex-col gap-2 w-full">
          <Button disabled={isEliminated} onClick={onVictory}>
            <Trophy />
            <p>Ganhou</p>
          </Button>
          <Button variant="outline" disabled={isEliminated} onClick={onEliminated}>
            <X />
            <p>Eliminado</p>
          </Button>
        </CardAction>
      </CardFooter>
    </Card>
  )
}
