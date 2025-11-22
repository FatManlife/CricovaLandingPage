const Contacts = () => {
    return (
        <section className="py-16 bg-gray-900 text-white" id="contact">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <h2 className="text-3xl font-bold mb-6">Comandă Vinuri Cricova</h2>
                <p className="mb-8 text-gray-300">
                    Completează formularul și te contactăm în scurt timp.
                </p>

                <form className="grid gap-4 max-w-md mx-auto">
                    <input
                        type="text"
                        placeholder="Nume complet"
                        className="p-3 rounded bg-gray-800 border border-gray-600 focus:ring-2"
                    />
                    <input
                        type="email"
                        placeholder="Email complet"
                        className="p-3 rounded bg-gray-800 border border-gray-600 focus:ring-2"
                    />
                    <input
                        type="tel"
                        placeholder="Telefon"
                        className="p-3 rounded bg-gray-800 border border-gray-600 focus:ring-2"
                    />
                    <input
                        type="number"
                        placeholder="Cantitate sticle"
                        min="1"
                        className="p-3 rounded bg-gray-800 border border-gray-600 focus:ring-2"
                    />

                    <button className="bg-yellow-500 text-black font-semibold py-3 rounded hover:bg-yellow-400">
                        Trimite comanda
                    </button>
                </form>
            </div>
        </section>
    );
}

export default Contacts