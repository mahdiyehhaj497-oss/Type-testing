export default function ResaultModl({WPM,accuracy,handleRestart}) {
    return (
      <>
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
          <div className="bg-[#111] p-10 rounded-2xl border border-gray-700 w-[400px]">
            <h1 className="text-white text-3xl font-bold text-center">
              Test Finished
            </h1>
            <div className="mt-8 space-y-4">
              <p className="text-gray-400 text-xl">
                WPM:
                <span className="text-white ml-2">{WPM}</span>
              </p>
                        <p className="text-gray-400 text-xl">
                            Accuracy:
                            <span className="text-white ml-2">{ accuracy}%</span>
              </p>
                    </div>
                    <button
                        onClick={handleRestart}
                        className="mt-8 w-full bg-blue-500 py-3 rounded-xl text-white"
                    >Restart</button>
          </div>
        </div>
      </>
    );
}