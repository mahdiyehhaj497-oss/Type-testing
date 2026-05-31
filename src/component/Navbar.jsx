export default function Navbar({bestWpm}) {
    return (
        <>
            <div className="flex justify-between flex-col md:flex-row items-center pb-[40px]">
                <div>
                    <img src="/images/logo-large.svg" alt="logo" className="w-[200px]"/>
                </div>
                <div className="flex gap-[60px] items-center">
                    <img src="/images/icon-personal-best.svg" alt="icon" className="w-[12px]" />
                    <p className="text-gray-500">
                        Personalbest:<span className="text-white">{bestWpm}WMP</span>
                    </p>
                </div>
            
            </div>
        </>
    )
}