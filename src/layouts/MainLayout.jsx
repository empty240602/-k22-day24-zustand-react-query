import { Header } from "./Header";
import { Outlet } from "react-router";

export function MainLayout() {
  return (
    <>
      <Header />
      <div>
        <Outlet />
      </div>
    </>
  );
}
