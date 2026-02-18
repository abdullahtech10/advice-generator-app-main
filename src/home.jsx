import { useEffect, useState } from "react"

function Home() {

    const [advice, setAdvice] = useState('')
    const [id, setId] = useState(null)
    const [loading, setLoading] = useState(false)

    const fetchAdvice = async () => {
        try {
            setLoading(true)
            const res = await fetch('https://api.adviceslip.com/advice?timestamp=' + new Date().getTime())
            const data = await res.json()
            // console.log(data);
            setAdvice(data.slip.advice)
            setId(data.slip.id)

        }
        catch(error){
            console.error('error fetching data', error);
            
        }finally{
            setLoading(false)
        }
    }

    useEffect(()=>{
        fetchAdvice()
    },[])


    return (
        <div className="container bg-Blue-950 min-h-screen flex justify-center items-center flex-col max-sm:px-5">
            <div className="bg-Blue-900 w-75 rounded-md p-5 relative overflow-visible max-sm:w-full">
                <p className="text-Green-300 uppercase tracking-widest text-[13px] text-center mb-4">advice #{id}</p>
                <h2 className="text-Blue-200 font-extrabold text-center mb-4">
                    {loading ? 'loading ...' : `"${advice}"`}
                    
                </h2>
                <img src="/assets/images/pattern-divider-desktop.svg" alt="" className="mb-4" />
                <button 
                    onClick={fetchAdvice}
                    // disabled={loading}
                    className="bg-Green-300 w-8 h-8 rounded-full text-center mt-4 absolute -bottom-4 transform left-1/2 -translate-x-1/2 cursor-pointer hover:shadow-Green-300 shadow-md scale-125 flex justify-center items-center">
                        {loading ? '...' : <img src="/assets/images/icon-dice.svg" alt="" className="w-4" /> }
                    
                </button>
            </div>
        </div>
    )
}

export default Home