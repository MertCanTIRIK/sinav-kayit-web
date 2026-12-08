import {
  Award, Backpack, BookOpen, Box, Calculator, Camera, Car, Crown, Gamepad2, Gem, Gift,
  Headphones, Laptop, Library, Medal, Music, Notebook, Palette, Pencil, Puzzle, Rocket,
  Shirt, Smartphone, Speaker, Star, Tablet, Ticket, Trophy, Watch, type LucideIcon,
} from "lucide-react";

// Ödüller için admin panelinden seçilebilen ikonlar
export const PRIZE_ICONS: Record<string, { icon: LucideIcon; label: string }> = {
  tablet: { icon: Tablet, label: "Tablet" },
  laptop: { icon: Laptop, label: "Bilgisayar" },
  smartphone: { icon: Smartphone, label: "Telefon" },
  watch: { icon: Watch, label: "Saat" },
  headphones: { icon: Headphones, label: "Kulaklık" },
  speaker: { icon: Speaker, label: "Hoparlör" },
  camera: { icon: Camera, label: "Kamera" },
  car: { icon: Car, label: "Araba" },
  gamepad: { icon: Gamepad2, label: "Oyun" },
  rocket: { icon: Rocket, label: "Roket" },
  library: { icon: Library, label: "Kitap seti" },
  book: { icon: BookOpen, label: "Kitap" },
  notebook: { icon: Notebook, label: "Defter" },
  pencil: { icon: Pencil, label: "Kalem" },
  palette: { icon: Palette, label: "Boya" },
  calculator: { icon: Calculator, label: "Hesap mak." },
  backpack: { icon: Backpack, label: "Çanta" },
  puzzle: { icon: Puzzle, label: "Puzzle" },
  box: { icon: Box, label: "Küp" },
  shirt: { icon: Shirt, label: "Tişört" },
  music: { icon: Music, label: "Müzik" },
  ticket: { icon: Ticket, label: "Bilet" },
  medal: { icon: Medal, label: "Madalya" },
  trophy: { icon: Trophy, label: "Kupa" },
  award: { icon: Award, label: "Ödül" },
  crown: { icon: Crown, label: "Taç" },
  star: { icon: Star, label: "Yıldız" },
  gem: { icon: Gem, label: "Mücevher" },
  gift: { icon: Gift, label: "Hediye" },
};

export function prizeIcon(name: string): LucideIcon {
  return (PRIZE_ICONS[name] ?? PRIZE_ICONS.gift).icon;
}
