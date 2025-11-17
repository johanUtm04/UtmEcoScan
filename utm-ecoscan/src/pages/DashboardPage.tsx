//🟢Importaciones
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Tablero, type DashboardPageProps } from "../ui";
import type { JSX } from "react";

function DashboardPage ({ user, onLogout }: DashboardPageProps): JSX.Element {
  return (
  <div className="main-container-tablero">
    <Navbar user={user} onLogout={onLogout} />
    <Tablero user={user} />
    <Footer />
  </div>
)};

export default DashboardPage;
