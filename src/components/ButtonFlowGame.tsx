import { RotateCcw, RotateCw } from "lucide-react"
import { Card } from "./ui/card"
import { useGame } from "@/context/game-provider";

export const ButtonFlowGame = () => {
  const { isClockwise, onInverseClock } = useGame()
  return (
    <Card
      className="flex flex-1 cursor-pointer flex-col items-center justify-center p-6 select-none"
      onClick={onInverseClock}
    >
      {isClockwise ? (
        <>
          <RotateCw size={160} />
          <p className="text-2xl">Sentido Horário</p>
        </>
      ) : (
        <>
          <RotateCcw size={160} />
          <p className="text-2xl">Sentido Anti-Horário</p>
        </>
      )}
    </Card>
  )
}
