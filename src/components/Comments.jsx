const Comments = () => {
    return (
        <section className="py-16 bg-gray-50">
            <div className="max-w-5xl mx-auto px-6">
                <h2 className="text-3xl font-bold text-center mb-10">
                    Ce spun clienții
                </h2>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="p-6 bg-gray-100 rounded-xl shadow">
                        <p className="italic text-gray-800">
                            „Cele mai fine spumante pe care le-am gustat. Cricova rămâne nr.1!”
                        </p>
                        <span className="block mt-4 font-bold text-right">
                            — Marina, Chișinău
                        </span>
                    </div>

                    <div className="p-6 bg-gray-100 rounded-xl shadow">
                        <p className="italic text-gray-800">
                            „O experiență vinicolă de top, iar calitatea este constant excelentă.”
                        </p>
                        <span className="block mt-4 font-bold text-right">
                            — Victor, Orhei
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Comments;