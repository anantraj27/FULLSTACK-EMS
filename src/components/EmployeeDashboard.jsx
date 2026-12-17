import { ArrowRightIcon, Calendar1Icon, DollarSignIcon, FileText, FileTextIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

const EmployeeDashboard = ({ data }) => {

    console.log(data)
    const emp = data?.employee;
    const card = [
        {

            icon: Calendar1Icon,
            value: data.currentMonthAttendance,
            title: "days present",
            subtitle: "This Month"
        },
        {

            icon: FileTextIcon,
            value: data.pendingLeaves,
            title: "pending leaves",
            subtitle: "Awaiting Approval"
        },
        {

            icon: DollarSignIcon,
            value: data.latestPayslip ? `$${data.latestPayslip.netSalary?.toLocaleString()}` : "N/A",
            title: "Latest Payslip",
            subtitle: "most recent payout"
        }

    ]
    return (
        <div className='animate-fade-in'>
            <div  >
                <h1 className='page-title'>Welcome {emp?.firstName}!</h1>
                <p className='page-subtitle'>
                    {emp?.position} - {emp?.department || "No Department"}
                </p>
            </div>

            <div className='grid  grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 mb-8'>

                {card.map((card, index) => {
                    return (

                        <div key={index} className=' card card-hover p-5 sm:p-6 relative overflow-hidden group flex items-center justify-between'>
                            <div>

                                <div className='absolute left-0 top-1 rounded-r-full bottom-0 w-1 bg-slate-500/70 hover:bg-indigo-500/70 ' />
                                <p className='text-sm font-medium text-slate-700'>{card.title}</p>
                                <p className='text-2xl font-bold text-slate-900'>{card.value}</p>

                            </div>
                            <card.icon className='size-10 p-2.5 rounded-lg bg-slate-100  text-slate-600 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors duration-200' />
                        </div>
                    )

                })}


                <div className='flex flex-col sm:flex-row gap-3'>

                    <Link to='/attendance' className='btn-primary text-center inline-flex items-center justify-center gap-2'>
                    Mark Attendance <ArrowRightIcon className='w-4 h-4'/>
                    </Link>
                     <Link to='/leave' className='btn-secondary inline-flex items-center justify-center gap-2'>
                    Apply for Leave <ArrowRightIcon className='w-4 h-4'/>
                    </Link>
                </div>

            </div>
        </div>
    )
}

export default EmployeeDashboard