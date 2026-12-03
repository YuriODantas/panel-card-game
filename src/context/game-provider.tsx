import { ArrowBigLeft, ArrowBigRight, PlusCircle } from "lucide-react"
import * as React from "react"

type Player = {
  name: string
  id: string
  count: number
  isEliminated: boolean
}

type GameProviderProps = {
  children: React.ReactNode
}

type GameProviderState = {
  players: Player[]
  addNewPlayer: (name: string) => void
  onVictory: (id: string) => void
  onEliminated: (id: string) => void
  isClockwise: boolean
  onInverseClock: () => void
  renderArrowFlowGame: (index: number) => React.JSX.Element | null
  openConfig: boolean
  toggleConfig: () => void
  openModalNewUser: boolean
  toggleModalNewUser: () => void
  onClearAllGame: () => void
  handleResetPlayersPoints: () => void
}

const GameProviderContext = React.createContext<GameProviderState | undefined>(
  undefined
)

const PLAYER_LOCAL_STORAGE = "@panel-card-game:players"

export function GameProvider({ children, ...props }: GameProviderProps) {
  const getLocalStoragePlayers = JSON.parse(
    localStorage.getItem(PLAYER_LOCAL_STORAGE) ?? "[]"
  )
  const [players, setPlayers] = React.useState<Player[]>(getLocalStoragePlayers)
  const [isClockwise, setIsClockwise] = React.useState(true)
  const [openConfig, setOpenConfig] = React.useState(false)
  const [openModalNewUser, setOpenModalNewUser] = React.useState(false)

  const setPlayersLocalStorage = (players: Player[]) => {
    const playersStringify = JSON.stringify(players)
    localStorage.setItem(PLAYER_LOCAL_STORAGE, playersStringify)
  }

  const toggleModalNewUser = () => {
    setOpenModalNewUser((state) => !state)
  }

  const toggleConfig = () => {
    setOpenConfig((state) => !state)
  }

  const onInverseClock = () => {
    setIsClockwise((state) => !state)
  }

  const addNewPlayer = (name: string) => {
    const playersAndNewPlayer = [
      ...players,
      {
        name,
        id: crypto.randomUUID(),
        count: 0,
        isEliminated: false,
      },
    ]
    setPlayers(playersAndNewPlayer)
    setPlayersLocalStorage(playersAndNewPlayer)
  }

  const onVictory = (id: string) => {
    setPlayers((state) =>
      state.map((player) =>
        player.id === id
          ? { ...player, count: player.count + 1, isEliminated: false }
          : { ...player, isEliminated: false }
      )
    )
    setIsClockwise(true)
  }

  const onEliminated = (id: string) => {
    setPlayers((state) =>
      state.map((player) =>
        player.id === id ? { ...player, isEliminated: true } : player
      )
    )
  }

  const handleResetPlayersPoints = React.useCallback(() => {
    setPlayers((state) =>
      state.map((player) => ({ ...player, count: 0, isEliminated: false }))
    )
    setOpenConfig(false)
  }, [setPlayers])

  const renderArrowFlowGame = (index: number) => {
    if (players.length - 1 === index) {
      return (
        <div className="cursor-pointer" onClick={toggleModalNewUser}>
          <PlusCircle size={36} />
        </div>
      )
    }
    if (isClockwise) {
      return <ArrowBigRight size={36} />
    }
    return <ArrowBigLeft size={36} />
  }

  const onClearAllGame = () => {
    setPlayers([])
    setIsClockwise(true)
    setOpenConfig(false)
    setOpenModalNewUser(false)
    setPlayersLocalStorage([])
  }

  type HandleKeyDownProps = {
    event: KeyboardEvent,
    keyPress: string,
    callback: () => void,
    isUseCtrl?: boolean
  }

  const handleKeyDown = React.useCallback(({event, keyPress, callback, isUseCtrl}: HandleKeyDownProps) => {
    if (event.repeat) {
      return
    }

    if (event.metaKey || event.altKey || (!isUseCtrl && event.ctrlKey)) {
      return
    }

    if (isUseCtrl) {
      if (event.ctrlKey && event.key.toLowerCase() === keyPress) {
        callback()
        return
      }
      return
    } else {
      if (event.ctrlKey) {
        return
      }
      if (event.key.toLowerCase() !== keyPress) {
        return
      }
      callback()
    }
  }, [])

  React.useEffect(() => {
    window.addEventListener("keydown", (event) =>
      handleKeyDown({event, keyPress: "1", callback: handleResetPlayersPoints, isUseCtrl: true})
    )
    return () => {
      window.removeEventListener("keydown", (event) =>
        handleKeyDown({event, keyPress: "1", callback: handleResetPlayersPoints, isUseCtrl: true})
      )
    }
  }, [handleResetPlayersPoints, handleKeyDown])

  React.useEffect(() => {
    if (!openModalNewUser) {
      window.addEventListener("keydown", (event) =>
        handleKeyDown({event, keyPress: "n", callback: () => setOpenModalNewUser(true)})
      )
    }
    return () => {
      if (!openModalNewUser) {
        window.removeEventListener("keydown", (event) =>
          handleKeyDown({event, keyPress: "n", callback: () => setOpenModalNewUser(true)})
        )
      }
    }
  }, [handleKeyDown, setOpenModalNewUser, openModalNewUser])

  return (
    <GameProviderContext.Provider
      {...props}
      value={{
        players,
        addNewPlayer,
        onEliminated,
        onVictory,
        isClockwise,
        onInverseClock,
        renderArrowFlowGame,
        openConfig,
        toggleConfig,
        openModalNewUser,
        toggleModalNewUser,
        onClearAllGame,
        handleResetPlayersPoints,
      }}
    >
      {children}
    </GameProviderContext.Provider>
  )
}

export const useGame = () => {
  const context = React.useContext(GameProviderContext)

  if (context === undefined) {
    throw new Error("useGame must be used within a GameProvider")
  }

  return context
}
