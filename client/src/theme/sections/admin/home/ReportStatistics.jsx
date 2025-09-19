import { Fragment, useState } from "react"

const ChartStick = ({ count, height, highlight, day }) => {
    return (
        <div 
            className="flex flex-col"
            style={{ height: `${ height }%` }}
        >
            <div 
                className={ `h-full flex items-center justify-center w-5 ${ highlight ? 'bg-linear-to-b from-secondary-600 to-secondary-700' : 'bg-secondary-400' } text-sm text-transparent hover:text-white rounded-full duration-300` }
            >
                { count }
            </div>
            <h2 className="text-2xl text-secondary-400 mt-10">{ day }</h2>
        </div>
    )
}

const ReportStatistics = () => {

    const [ data, setData ] = useState([
        { count: 15, day: "7" },
        { count: 17, day: "8" },
        { count: 9, day: "9" },
        { count: 5, day: "10" },
        { count: 17, day: "11" },
        { count: 25, day: "12" },
        { count: 7, day: "13" },
        { count: 9, day: "14" },
        { count: 40, day: "15" },
        { count: 35, day: "16" },
        { count: 28, day: "17" },
        { count: 18, day: "18" },
        { count: 6, day: "19" },
        { count: 16, day: "20" },
    ])

    const maxCount = Math.max(...data.map(item => item.count))

    return (
        <section className="w-full p-7 bg-linear-to-r from-secondary-200 to-secondary-200 rounded-[40px]">
            <h4 className='text-xl text-primary-500 mb-2 font-medium'>Report Statistics</h4>
            <div className={`flex items-end justify-between h-70`}>
                {
                    data.map(( item, index ) => (
                        <ChartStick count={ item.count } height={ (item.count / maxCount) * 100 } highlight={ item.count === maxCount } key={index}/>
                    ))
                }                
            </div>
        </section>
    )
}

export default ReportStatistics