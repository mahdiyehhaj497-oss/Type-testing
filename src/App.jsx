import { useEffect, useState } from "react"
import CalculateWpm from "../util.js/calculateWPM"
import calculateAccuracy from "../util.js/calculateAccuracy"
import Navbar from "./component/Navbar"
import Timer from "./component/Timer"
import data from "./data.json"
import Text from "./component/Text"
import ResultModal from "./component/ResaultModal"
import ShowOverLay from "./component/ShowOverly"
import InputBox from "./component/InputBox"
import Confetti from "react-confetti"
export default function App() {

  const [timer, setTimer] = useState(60)
  const [correctChars, setCorrectChars] = useState(0)
  const [typedChars, setTypedChars] = useState(0)
  const [text, setText] = useState(getRandomText("easy"))
  const [input, setInput] = useState("")
  const [isStarted, setIsStarted] = useState(false)
  const [isFinished, setIsFinished] = useState(false)
  const [difficulty, setDifficulty] = useState("easy")
  const [showOverlay, setShowOverlay] = useState(true)
  const [showResult, setShowResult] = useState(false)
  const [bestWpm, setBestWpm] = useState(0)
  const [mode, setMode] = useState("timed")
  const [showConfetti, setShowConfetti] = useState(false)
  
  const elapsedTime =
    mode === "timed" ? 60 - timer : Math.max(1, typedChars / 5);
  const WPM = CalculateWpm(correctChars, elapsedTime);
  const accuracy = calculateAccuracy(correctChars, typedChars);

  function getRandomText(level) {
    const texts = data[level]
    const randomIndex = Math.floor(Math.random() * texts.length)
    return texts[randomIndex].text
  }
  
  function handleRestart() {
    setTimer(60)
    setCorrectChars(0)
    setTypedChars(0)
    setInput("")
    setIsStarted(false)
    setIsFinished(false)
    setShowResult(false)
    setText(getRandomText(difficulty))
  }
  function handleDifficulty(level) {
    setDifficulty(level)
    setText(getRandomText(level))
    setInput("")
    setCorrectChars(0)
    setTypedChars(0)
    setIsStarted(false)
    setIsFinished(false)
    setTimer(60) 
  }
  
  function handleStart() {
  setShowOverlay(false)
  }
  
  useEffect(() => {
    if (isFinished && WPM > bestWpm) {
      setBestWpm(WPM)
      setShowConfetti(true)
      setTimeout(() => {
        setShowConfetti(false)
      },1000)
    }
  }, [isFinished, WPM, bestWpm])
  

  return (
    <>
      <div className="bg-black min-h-screen font-sans px-4 md:px-10 lg:px-20 py-[20px]">
        {showConfetti && (
          <Confetti
            numberOfPieces={200}
            width={window.innerWidth}
            height={window.innerHeight}
            gravity={0.2}
            recycle={false}
          />
        )}
        <Navbar bestWpm={bestWpm} />
        <div className="flex justify-between items-center flex-col md:flex-row  border-b border-gray-700 pb-2 ">
          <div className="flex gap-2">
            <h1 className="text-gray-500">
              WPM:
              <span className="text-white font-bold ml-2">{WPM}</span>
            </h1>
            <p className="text-gray-500 ">
              {" "}
              Accuracy:
              <span className="text-red-400 font-bold ml-2">{accuracy}</span>
            </p>
            <Timer
              timer={timer}
              setTimer={setTimer}
              isStarted={isStarted}
              setIsStarted={setIsStarted}
              isFinished={isFinished}
              setIsFinished={setIsFinished}
              setShowResult={setShowResult}
              mode={mode}
            />
          </div>
          <div className="flex items-center gap-2">
            <p className="text-gray-500">Difficalty:</p>
            <button
              onClick={() => handleDifficulty("easy")}
              className={` border px-[10px] py-[1px]   rounded-[6px] hover:text-blue-400 hover:border-blue-400 ${
                difficulty === "easy"
                  ? " text-blue-400 border border-blue-400"
                  : "text-white border-gray-500"
              }`}
            >
              Easy
            </button>
            <button
              onClick={() => handleDifficulty("medium")}
              className={` border px-[10px] py-[1px]   rounded-[6px] hover:text-blue-400 hover:border-blue-400 ${
                difficulty === "medium"
                  ? " text-blue-400 border border-blue-400"
                  : "text-white border-gray-500"
              }`}
            >
              Meduim
            </button>
            <button
              onClick={() => handleDifficulty("hard")}
              className={` border px-[10px] py-[1px]   rounded-[6px] hover:text-blue-400 hover:border-blue-400 ${
                difficulty === "hard"
                  ? " text-blue-400 border border-blue-400"
                  : "text-white border-gray-500"
              }`}
            >
              Hard
            </button>
          </div>
          <div className="flex items-center gap-2">
            <p className="text-gray-500">Mode:</p>
            <button
              disabled={isStarted}
              onClick={() => setMode("timed")}
              className={`${mode === "timed" ? "border-blue-400 text-blue-400" : "text-white border-gray-500"} text-center border-1  px-[10px] py-[1px] rounded-[6px]  hover:text-blue-400 hover:border-blue-400`}
            >
              Timed
            </button>
            <button
              disabled={isStarted}
              onClick={() => setMode("passage")}
              className={`${mode === "passage" ? "text-blue-400 border-blue-400" : "text-white border-gray-500"}  text-center border-1  px-[10px] py-[1px] rounded-[6px]  hover:text-blue-400 hover:border-blue-400`}
            >
              Passage
            </button>
          </div>
        </div>
        <InputBox
          isFinished={isFinished}
          input={input}
          text={text}
          setInput={setInput}
          isStarted={isStarted}
          setIsStarted={setIsStarted}
          setCorrectChars={setCorrectChars}
          setIsFinished={setIsFinished}
          setTypedChars={setTypedChars}
          mode={mode}
          setShowResult={setShowResult}
        />
        <div className={showOverlay ? "blur-sm" : ""}>
          <Text text={text} input={input} />
        </div>
         {showOverlay && <ShowOverLay handleStart={handleStart} />}
      {isFinished && (
        <button
          onClick={handleRestart}
          className="text-white border px-4 py-2 rounded"
        >
          Restart
        </button>
      )}
      {showResult && (
        <ResultModal
          WPM={WPM}
          accuracy={accuracy}
          handleRestart={handleRestart}
        />
      )}
    </div>
    </>
  );
}





















