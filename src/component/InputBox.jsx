import { useEffect, useRef } from "react"




    const InputBox = ({
      input,
      isFinished,
      isStarted,
      setInput,
        setCorrectChars,
      setIsFinished,
        setIsStarted,
        setTypedChars,
        text,
        mode,
      setShowResult,
    }) => {
      const inputRef = useRef(null);
      useEffect(() => {
        inputRef.current.focus();
      }, [isFinished]);

      function handleTyping(e) {
        const value = e.target.value;

        if (!isStarted) {
          setIsStarted(true);
        }
        setInput(value);
        setTypedChars(value.length);

        let correct = 0;

        for (let i = 0; i < value.length; i++) {
          if (value[i] === text[i]) {
            correct++;
          }
        }
        setCorrectChars(correct);

        if (mode === "passage" && value.length >= text.length) {
          setIsFinished(true);
          setShowResult(true);
        }
      }

      return (
        <>
          <div>
            <input
              type="text"
              ref={inputRef}
              onChange={handleTyping}
              value={input}
              className="w-full bg-gray text-white mt-10 p-4 rounde-lg opacity-0 outline-none"
            />
          </div>
        </>
      );
}
    export default InputBox