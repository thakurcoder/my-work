import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Button variant={"link"}>button link</Button>
      <Button variant={"outline"}>button outline</Button>
      <Button variant={"default"}>button default</Button>
      <Button variant={"secondary"}>button secondary</Button>
      <Button variant={"destructive"}>button destructive</Button>
      <Button variant={"ghost"} size={"lg"}>button ghost</Button>
    </div>
  );
}
