// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { ToolIcon } from './ToolIcon';

interface FavoriteStarProps {
  readonly isOn: boolean;
  readonly onLabel: string;
  readonly offLabel: string;
  readonly onToggle: () => void;
}

export function FavoriteStar({ isOn, onLabel, offLabel, onToggle }: FavoriteStarProps) {
  return (
    <button className={isOn ? 'fav-star tap is-on' : 'fav-star tap'} aria-label={isOn ? onLabel : offLabel} aria-pressed={isOn} onClick={onToggle}>
      <ToolIcon name={isOn ? 'favorite-filled' : 'favorite'} size={22} />
    </button>
  );
}
