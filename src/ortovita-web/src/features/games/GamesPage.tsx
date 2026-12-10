import { useParams } from "react-router-dom";
import { PlaceholderPage } from "@/shared/components/PlaceholderPage/PlaceholderPage";
import { games } from "./data";

/** Rota placeholder dos jogos (/jogos e /jogos/:gameId) até a integração real. */
export function GamesPage() {
  const { gameId } = useParams();
  const game = games.find((item) => item.id === gameId);

  return <PlaceholderPage title={game ? game.name : "Jogos"} />;
}
