import { IESCO, Municipality, Other, WASA } from '../../../assets/CustomIcons'
import { getLastStatus } from '../../../utils/helper'
import Button from './Button'

const ReportItem = ({ report, handler, isPending }) => {
    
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
            { !isPending && <p className='text-sm text-secondary-400'>{ getLastStatus(report.status)?.description ? getLastStatus(report.status).description : "N/A" }</p> }
            <div className='flex items-center justify-end gap-5'>
                <span className={ `text-sm px-3 ${ report.currentStatus === "Pending" ? 'bg-yellow-400/20 text-yellow-400' : report.currentStatus === "Forwarded" ? 'bg-blue-600/15 text-blue-600' : report.currentStatus === "In-Progress" ? 'bg-zinc-400/20 text-zinc-500' : report.currentStatus === "Resolved" && 'bg-green-500/15 text-green-500' } rounded-full` }>{ report.currentStatus }</span>
                <span className={ `text-sm px-3 ${ report.priority == "High" ? 'bg-red-600/20 text-red-600' : report.priority == "Medium" ? "bg-yellow-400/20 text-yellow-400" : report.priority == "Low" && "bg-green-500/20 text-green-500" } rounded-full` }>{ report.priority }</span>
                <div className='self-end md:self-auto'>
                    {
                        report.currentStatus === "Pending" ? 
                        <Button text={ "Forward" } id={ report._id } handler={ handler.getForwardModalHandler } /> :
                        report.currentStatus === "Forwarded" ? 
                        <Button text={ "Assign" } id={ report._id } handler={ handler.getAssignModalHandler } /> :
                        report.currentStatus === "In-Progress" &&
                        <Button text={ "Complete" } id={ report._id } handler={ handler.getCompleteModalHandler } />
                        
                    }
                </div>
            </div>
        </div>
    )
}

export default ReportItem