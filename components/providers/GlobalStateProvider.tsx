"use client"
import { store } from "@/reduc/store";
import React from "react";
import { Provider } from "react-redux";
type Props = Readonly<{
  children: React.ReactNode;
}>;
const GlobalStateProvider = ({ children }: Props) => {
  return <Provider store={store}>{children}</Provider>;
};

export default GlobalStateProvider;
