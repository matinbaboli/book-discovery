import Image from "next/image";

const MainPage = () => {
  return (
    <section className="relative isolate flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-main-background">
      {/* Texture */}
      <div className="absolute inset-0 -z-10 bg-[url('/paper-texture.webp')] bg-cover bg-center opacity-35" />

      {/* Gradient */}
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-main-background to-transparent" />

      {/* Content */}
      <div className="flex flex-col items-center gap-6 px-6 text-center">
        <Image
          width={287}
          height={268}
          alt="Book showcase"
          src="/main-page-books-mobile.png"
          className="h-auto w-64 md:w-80"
          priority
        />

        <h1 className="font-heading text-4xl font-semibold md:text-5xl lg:text-6xl">
          Welcoming Text
        </h1>
      </div>
    </section>
  );
};

export default MainPage;
