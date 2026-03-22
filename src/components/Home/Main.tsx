import { Outlet } from "@tanstack/react-router";

import "simplebar-react/dist/simplebar.min.css";
import { FC } from "react";

export const AppLayout: FC = () => {
  return <Main />;
};

export const Main = () => {
  return (
    <div className="w-full bg-gray-900">
      <main className="lg:pl-72 w-full mt-16 lg:mt-0">
        <Outlet></Outlet>
      </main>
    </div>
  );
};
