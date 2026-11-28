import { Button } from "@/components/ui/button";
import MainPage from "@/contents/mainPage/MainPage";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between px-6 bg-white dark:bg-black sm:items-start">
        <MainPage/>
      </main>
    </div>
  );
}
