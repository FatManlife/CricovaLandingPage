const Benefits = () => {
    return (
        <section className="py-16 bg-gray-50">
            <div className="max-w-5xl mx-auto px-6">
                <h2 className="text-3xl font-bold text-center mb-10">
                    De ce să alegi Cricova?
                </h2>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="p-6 bg-gray-100 rounded-xl shadow">
                        <h3 className="font-bold text-xl mb-2">Calitate Premium</h3>
                        <p className="text-gray-700">
                            Vinuri apreciate internațional, realizate cu tehnologie avansată.
                        </p>
                    </div>

                    <div className="p-6 bg-gray-100 rounded-xl shadow">
                        <h3 className="font-bold text-xl mb-2">Tradiție Moldovenească</h3>
                        <p className="text-gray-700">
                            Peste 60 de ani de istorie și rețete transmise prin generații.
                        </p>
                    </div>

                    <div className="p-6 bg-gray-100 rounded-xl shadow">
                        <h3 className="font-bold text-xl mb-2">Pivnițe Unice</h3>
                        <p className="text-gray-700">
                            Galerii subterane impresionante, cu microclimat ideal pentru maturare.                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Benefits; 