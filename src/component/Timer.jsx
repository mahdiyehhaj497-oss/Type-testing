import { useEffect, useState } from "react"

const Timer = ({
    mode,
    timer,
    setTimer,
    isStarted,
    setIsStarted,
    setIsFinished,
    setShowResult,
}) => {
    const [displayTime, setDisplayTime] = useState("")

    useEffect(() => {
        if (!isStarted) {
            return;
        }
        if (mode !== "timed") {
            return;
        }
        let intervalId = setInterval(() => {
            setTimer((prev) => {
                if (prev <= 0) {
                    clearInterval(intervalId)
                    return 0
                }
                return prev -1
            })

        }, 1000)
        return ()=>clearInterval(intervalId)

    }, [isStarted, mode])
    

    useEffect(() => {
        if (mode === "timed" && timer===0) {
            setIsFinished(true)
            setShowResult(true)
        }
        let FormatedTime = `${Math.floor(timer / 60)
            .toString()
            .padStart(0,2)} :${(timer % 60).toString().padStart(2,0)}`
setDisplayTime(FormatedTime)
},[timer,mode])

    return (
        <div>
            <p className="text-gray-500">Time:
                <span className="text-yellow-500 font-bold ml02">{displayTime }</span>
            </p>
        </div>
    )
}

export default Timer