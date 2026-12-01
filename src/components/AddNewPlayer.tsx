import { useGame } from "@/context/game-provider"
import React from "react"
import { Button } from "./ui/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog"
import { Input } from "./ui/input"

export const AddNewPlayer = () => {
  const { addNewPlayer, openModalNewUser, toggleModalNewUser } = useGame()
  const [inputValue, setInputValue] = React.useState("")

  const handleSubmit = React.useCallback(() => {
    addNewPlayer(inputValue)
    toggleModalNewUser()
    setTimeout(() => {
      setInputValue("")
    }, 1000)
  }, [inputValue, addNewPlayer, toggleModalNewUser])

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) {
        return
      }

      if (event.metaKey || event.ctrlKey || event.altKey) {
        return
      }

      if (event.key.toLowerCase() !== "enter") {
        return
      }

      
      if (inputValue.length < 3) {
        return
      }

      handleSubmit()
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [inputValue, handleSubmit])

  return (
    <Dialog open={openModalNewUser} onOpenChange={toggleModalNewUser}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Novo Jogador</DialogTitle>
        </DialogHeader>
        <p>Nome</p>
        <Input
          id="name-1"
          name="name"
          placeholder="Digite o nome aqui"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <DialogFooter>
          <Button variant="outline" onClick={() => toggleModalNewUser()}>
            Cancelar
          </Button>
          <Button disabled={inputValue.length < 3} onClick={handleSubmit}>Cadastrar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
