import { ButtonFlowGame } from "./components/ButtonFlowGame"
import { Header } from "./components/Header"
import { PlayersList } from "./components/PlayersList"

export function App() {
  return (
    <div className="flex min-h-svh p-6">
      <div className="itens-center flex w-full flex-col justify-between gap-8 text-sm leading-loose">
        <Header />
        <PlayersList />
        <ButtonFlowGame />
      </div>
    </div>
  )
}

export default App
