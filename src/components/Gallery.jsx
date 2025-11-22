import img1 from "../assets/cricova.jpg"
import img2 from "../assets/maxresdefault.jpg"
import img3 from "../assets/cricovaimg.jpg"

const Gallery = () => {
    return (
        <section className="py-16 bg-gray-50">
            <div className="max-w-6xl mx-auto px-6">
                <h2 className="text-3xl font-bold text-center mb-10">Galerica Cricova</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <img src={`${img1}`}
                        className="rounded-xl shadow-lg"
                    />
                    <img src={`${img2}`}
                        className="rounded-xl shadow-lg"
                    />
                    <img src={`${img3}`}
                        className="rounded-xl shadow-lg"
                    />
                </div>
            </div>
        </section>
    );
}

export default Gallery;
