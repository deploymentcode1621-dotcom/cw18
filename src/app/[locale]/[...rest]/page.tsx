import { notFound } from "next/navigation";

/** Sends unknown addresses to the localised 404 page. */
export default function CatchAll() {
  notFound();
}
