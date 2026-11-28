import Image from "next/image"


const MainPage = () => {
    return (
        <section className="flex flex-col justify-center items-center w-full h-screen">
            <Image width={287} height={268} alt="book-showcase" src="/main-page-books-mobile.png"/>
            <h1 className="font-heading font-semibold text-4xl">Welcoming Text</h1>
        </section>
    )
}

export default MainPage

