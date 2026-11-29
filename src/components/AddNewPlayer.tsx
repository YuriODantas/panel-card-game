import { useGame } from "@/context/game-provider"
import { Button } from "./ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog"
import { Input } from "./ui/input"
import { useState } from "react"

export const AddNewPlayer = () => {
  const { addNewPlayer } = useGame()
  const [inputValue, setInputValue] = useState("")
  const [open, setOpen] = useState(false)
  const handleSubmit = () => {
    addNewPlayer(inputValue)
    setOpen(false)
    setTimeout(() => {
      setInputValue("")
    }, 1000);
  }
  return (
    <Dialog open={open}>
      <DialogTrigger render={<Button onClick={() => setOpen(true)}>Adicionar jogador</Button>} />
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
          <DialogClose render={<Button variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>} />
          <Button onClick={handleSubmit}>Cadastrar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
