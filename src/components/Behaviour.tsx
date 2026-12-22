"use client";

import { useEffect } from "react";
import { start } from "@/site/behaviour";

/** Runs the page script once the server-rendered markup is hydrated, and tears it down on unmount. */
export default function Behaviour() {
  useEffect(() => start(), []);
  return null;
}
