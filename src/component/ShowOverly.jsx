export default function ShowOverly({handleStart}) {
    return (
        <>
            <div>
       /         <button onClick={handleStart} className="bg-blue-500 text-white px-8 py-4 rouded-xl text-2xl ">Start Typing Test</button>
                <p className="text-white mt-4">Or click the text and start typing</p>
        </div>
        </>
    )
}