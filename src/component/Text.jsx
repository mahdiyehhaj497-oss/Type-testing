const Text = ({ text, input }) => {
    return (
        <p className="text-xl md:text-3xl leading-relaxed border-b border-gray 500 mt-[-80px]">
            {text.split("").map((chart, index) => {
                let color = "text-gray-500";
                if (index < input.length) {
                    color = input[input] === chart ? "text-green-400" : "text-red-400"
                }
                const isCurrent = index === input.length
                
                return (
                    <span
                        key={index}
                        className={`${color} ${isCurrent ? "border-1-2 border-yellow-400" : ""
                            }`}
                    >
                        {chart}
                    </span>
                );
            })}
        </p>
    );
};
export default Text