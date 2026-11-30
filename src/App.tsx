import { ButtonFlowGame } from "./components/ButtonFlowGame";
import { CardPlayer } from "./components/CardPlayer";
import { Header } from "./components/Header";
import { useGame } from "./context/game-provider";

export function App() {
  const { players, onEliminated, onVictory, renderArrowFlowGame } = useGame()

  return (
    <div className="flex min-h-svh p-6">
      <div className="itens-center flex w-full flex-col justify-between gap-8 text-sm leading-loose">
        <Header />
        <div className="flex flex-row items-center justify-center gap-2">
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
        <ButtonFlowGame />
      </div>
    </div>
  )
}

export default App
