import heroImage from "../assets/wine-background-uk1erk0z2ou1t1w9.jpg";

const Hero = () => {
    return (
        <section
            className="bg-cover bg-center h-screen flex items-center justify-center text-white"
            style={{
                backgroundImage: `url(${heroImage})`,
            }}

        >
            <div className="text-center bg-black/50 p-6 rounded-xl">
                <h1 className="text-4xl font-bold mb-4">Vinuri Premium Cricova</h1>
                <p className="text-lg mb-6"> Arome elegante, tradiție moldovenească și calitate recunoscută
                    internațional.</p>
                <a
                    href="#contact"
                    className="bg-yellow-500 text-black px-6 py-3 rounded-md font-semibold hover:bg-yellow-400"
                >
                    Comandă acum
                </a>
            </div>
        </section>
    );
}

export default Hero