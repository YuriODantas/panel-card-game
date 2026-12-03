import { useGame } from "@/context/game-provider"
import { UserRoundPlus } from "lucide-react"
import { CardPlayer } from "./CardPlayer"
import { Card, CardContent } from "./ui/card"

export const PlayersList = () => {
  const {
    players,
    onEliminated,
    onVictory,
    renderArrowFlowGame,
    toggleModalNewUser,
  } = useGame()
  return (
    <div className="flex flex-row items-center justify-center gap-2">
      {players.length === 0 && (
        <div className="flex flex-col items-center justify-center gap-4">
          <p className="text-lg">
            Nenhum jogador cadastrado. Por favor toque no card abaixo para
            cadastrar seu primeiro jogador.
          </p>
          <Card
            className="flex cursor-pointer items-center justify-center select-none"
            onClick={toggleModalNewUser}
          >
            <UserRoundPlus size={52} />
            <CardContent>
              <p className="text-lg">Adicionar jogador</p>
            </CardContent>
          </Card>
        </div>
      )}
      {players.length > 0 && (
        <div className="flex overflow-x-scroll no-scrollbar">
          {players.map((player, index) => (
            <div className="flex flex-row items-center justify-center gap-3">
              <CardPlayer
                key={player.id}
                name={player.name}
                count={player.count}
                isEliminated={player.isEliminated}
                onEliminated={() => onEliminated(player.id)}
                onVictory={() => onVictory(player.id)}
              />
              {renderArrowFlowGame(index)}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
