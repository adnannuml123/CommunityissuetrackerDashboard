import { Fragment } from 'react'
import { useEffect, useState } from 'react'
import { IESCO, Municipality, Other, WASA } from '../../../../assets/CustomIcons'
import Button from '../../../components/admin/Button'
import { getLastStatus } from '../../../../utils/helper'
import ForwardReport from '../../../models/report/ForwardReport'
import Modal from '../../../components/admin/modal/Modal'


const NavItem = ({ index, text, handler, currentItem }) => {

    return (
        <li
            className={ `text-lg md:text-xl whitespace-nowrap border-b-3 ${ index === currentItem ? 'text-primary-500 border-primary-500' : 'text-secondary-400 border-transparent' } hover:text-primary-500/70 pb-2 px-2 font-medium cursor-pointer duration-300` } 
            onClick={ handler }
        >
            { text }
        </li>
    )
}

const ReportItem = ({ report, handler }) => {
    
    return (
        <div className='w-full flex flex-col md:flex-row gap-3 items-center justify-between bg-linear-to-r from-transparent to-transparent hover:from-secondary-200 hover:to-secondary-300 p-5 rounded-2xl duration-300'>
            <div className='flex flex-col 2xl:flex-row items-center justify-between gap-8'>
                <span className='flex items-center justify-center h-[45px] w-[45px]'>
                    { 
                        report.category == "WASA" ? <WASA /> :
                        report.category == "IESCO" ? <IESCO /> :
                        report.category == "Municipality" ? <Municipality /> :
                        report.category == "Other" && <Other />
                    }
                </span>
                <div>
                    <span className='text-white text-xs px-2 py-0.5 rounded-full bg-secondary-400'>{ report.subCategory }</span>
                    <h4 className='text-lg text-primary-500 font-medium'>{ report.title }</h4>
                    <p className='text-md text-secondary-400'>{ report.description }</p>
                </div>
            </div>
            <h4 className='text-md text-primary-500 font-medium'>{ report.reporter.name }</h4>
            <div className='flex items-center justify-end gap-5'>
                <span className={ `text-sm px-3 ${ getLastStatus(report.status).statusType === "Pending" && 'bg-yellow-400/20 text-yellow-400' } rounded-full` }>{ getLastStatus(report.status).statusType }</span>
                <span className={ `text-sm px-3 ${ report.priority == "High" ? 'bg-red-600/20 text-red-600' : report.priority == "Medium" ? "bg-yellow-400/20 text-yellow-400" : report.priority == "Low" && "bg-green-500/20 text-green-500" } rounded-full` }>{ report.priority }</span>
                <div className='self-end md:self-auto'>
                    <Button text={ "Forward" } id={ report._id } handler={ handler.getForwardModalHandler } />
                </div>
            </div>
        </div>
    )
}

const PendingReports = () => {

    const [ item, setItem ] = useState(0)

    const [ reports, setReports ] = useState([
        { 
            _id: "8dshr3hff94tmaofd",
            title: "Water supply disruption in Block A", 
            description: "No water supply for the last 3 days in our area", 
            category: "WASA", 
            subCategory: "Leakage", 
            priority: "High", 
            status: [ 
                { statusType: "Pending" }
            ], 
            reporter: { name: "John Rick" } 
        },
        { 
            _id: "7w953mf0epffeafdsgasf",
            title: "Street lights not working", 
            description: "Main road street light have been off for a week",
            category: "IESCO",
            subCategory: "Street Lights",
            priority: "Medium",
            status: [
                { statusType: "Pending" }
            ],
            reporter: { name: "John Rick" } },
        {
            _id: "523n62o602mfsfsagf",
            title: "Power outage issue",
            description: "Frequent power cuts in our locality",
            category: "Municipality",
            subCategory: "Electricity",
            priority: "Low",
            status: [ 
                { statusType: "Pending" }
            ],
            reporter: { name: "John Rick" } 
        },
        {
            _id: "16ijtwe0fse9f0dsfsa",
            title: "Water supply disruption in Block A",
            description: "No water supply for the last 3 days in our area",
            category: "Other",
            subCategory: "Leakage",
            priority: "Low",
            status: [ 
                { statusType: "Pending" }
            ],
            reporter: { name: "John Rick" } 
        },
        { 
            _id: "f8asf9a2412r251",
            title: "Water supply disruption in Block A",
            description: "No water supply for the last 3 days in our area",
            category: "Other",
            subCategory: "Leakage",
            priority: "Low",
            status: [ 
                { statusType: "Pending" }
            ],
            reporter: { name: "John Rick" }
        }
    ])

    const [ displayReports, setDisplayReports ] = useState(reports)

    useEffect(() => {
        if (item === 0) setDisplayReports(reports)
        setDisplayReports(
            reports.filter((r) => {
                if (item === 1) return r.category === "WASA"
                if (item === 2) return r.category === "IESCO"
                if (item === 3) return r.category === "Municipality"
                if (item === 4) return r.category === "Other"                
                return true
            })
        )
    }, [item])

    
    const [ children, setChildren ] = useState(null)
    
    const getForwardModalHandler = (e) => {
        const { id } = e.target
        setChildren(<ForwardReport id={ id } cancelHandler={ cancelHandler } />)
    }

    const cancelHandler = (e) => {
        e.preventDefault()
        setChildren(null)
    }

    return (    
        <Fragment>
            <Modal children={ children } />
            <section className='w-full'>
                <nav>
                    <ul className='flex items-center justify-start gap-2 overflow-scroll'>
                        <NavItem index={0} text={ "Pending Reports" } handler={ () => setItem(0) } currentItem={ item } />
                        <NavItem index={1} text={ "WASA" } handler={ () => setItem(1) } currentItem={ item } />
                        <NavItem index={2} text={ "IESCO" } handler={ () => setItem(2) } currentItem={ item } />
                        <NavItem index={3} text={ "Municipality" } handler={ () => setItem(3) } currentItem={ item } />
                        <NavItem index={4} text={ "Other" } handler={ () => setItem(4) } currentItem={ item } />
                    </ul>
                </nav>
                <div className='w-full flex flex-col items-start justify-start gap-5 mt-5'>
                    {
                        displayReports.map(( report, index ) => (
                            <ReportItem report={ report } handler={{ getForwardModalHandler }} key={ index } />
                        ))
                    }
                </div>
            </section>
        </Fragment>
    )
}

export default PendingReports