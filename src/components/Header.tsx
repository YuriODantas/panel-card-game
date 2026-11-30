import { AddNewPlayer } from "./AddNewPlayer";
import { Logo } from "./Logo";
import { Options } from "./Options";

export const Header = () => {
  return (
    <div className="flex flex-row gap-2 justify-between">
      <Logo />
      <Options />
      <AddNewPlayer />
    </div>
  )
}
