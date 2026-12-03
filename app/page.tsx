import { redirect } from "next/navigation";

// open the planner right away from the main link
export default function Home() {
  redirect("/courses");
}