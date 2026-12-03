import { User2, Eraser, Settings, Mop } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command"
import { useGame } from "@/context/game-provider"

export function Options() {
  const { openConfig, toggleConfig, toggleModalNewUser, onClearAllGame, handleResetPlayersPoints } =
    useGame()

  return (
    <div className="flex flex-col gap-4">
      <Button onClick={toggleConfig} variant="outline" className="w-fit">
        <Settings />
        <p>Configurações</p>
      </Button>
      <CommandDialog open={openConfig} onOpenChange={toggleConfig}>
        <Command>
          <CommandInput placeholder="Digite o comando ou busque..." />
          <CommandList>
            <CommandEmpty>Ação não encontrada.</CommandEmpty>
            <CommandGroup heading="Ações">
              <CommandItem
                onSelect={() => {
                  toggleModalNewUser()
                  toggleConfig()
                }}
              >
                <User2 />
                <span>Adicionar novo jogador</span>
                <CommandShortcut>N</CommandShortcut>
              </CommandItem>
              <CommandItem onSelect={handleResetPlayersPoints}>
                <Eraser />
                <span>Zerar placar</span>
                <CommandShortcut>Ctrl + 1</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandGroup heading="Sistema">
              <CommandItem
                onSelect={() => {
                  onClearAllGame()
                }}
              >
                <Mop />
                <span>Limpar tudo (inclui cache)</span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </div>
  )
}
