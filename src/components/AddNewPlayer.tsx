import { useGame } from "@/context/game-provider"
import { useState } from "react"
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
  const [inputValue, setInputValue] = useState("")

  const handleSubmit = () => {
    addNewPlayer(inputValue)
    toggleModalNewUser()
    setTimeout(() => {
      setInputValue("")
    }, 1000)
  }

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
          <Button onClick={handleSubmit}>Cadastrar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
