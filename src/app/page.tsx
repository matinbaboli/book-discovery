import { Button } from "@/components/ui/button";
import MainPage from "@/contents/mainPage/MainPage";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center font-sans dark:bg-black w-full">
      <main className="flex flex-1 w-full flex-col items-center justify-between bg-main-background dark:bg-black sm:items-start">
        <MainPage/>
      </main>
    </div>
  );
}
