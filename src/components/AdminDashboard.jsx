import { Building2Icon, UserIcon } from 'lucide-react'
import React from 'react'

const AdminDashboard = ({data}) => {

    const stats =[
        
        {

            icon: UserIcon,
            value: data.totalEmployees,
            lable: "Total Employee",
            subtitle: "Active workforce"
        },
         {

            icon: Building2Icon,
            value: data.totalDepartments,
            lable: "Departments",
            subtitle: "Organization units"
        },
        {

            icon: Calendar1Icon,
            value: data.todayAttendance,
            lable: "Today's Attendance",
            subtitle: "checked in today"
        },
        
        {

            icon: FileTextIcon,
            value: data.pendingLeaves,
            lable: "pending leaves",
            subtitle: "Awaiting Approval"
        },

    ]
return (
        <div className='animate-fade-in'>
            <div  >
                <h1 className='page-title'>Welcome </h1>
                <p className='page-subtitle'>
                   Welcome back ,Admine-here's  is your overview!
                </p>
            </div>

            <div className='grid  grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-8'>

                {stats.map((s) => {
                    return (

                        <div key={s.lable} className=' card card-hover p-5 sm:p-6 relative overflow-hidden group flex items-center justify-between'>
                            <div>

                                <div className='absolute left-0 top-1 rounded-r-full bottom-0 w-1 bg-slate-500/70 hover:bg-indigo-500/70 ' />
                                <p className='text-sm font-medium text-slate-700'>{s.lable}</p>
                                <p className='text-2xl font-bold text-slate-900'>{s.value}</p>

                            </div>
                            <s.icon className='size-10 p-2.5 rounded-lg bg-slate-100  text-slate-600 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors duration-200' />
                        </div>
                    )

                })}


                {/* <div className='flex flex-col sm:flex-row gap-3'>

                    <Link to='/attendance' className='btn-primary text-center inline-flex items-center justify-center gap-2'>
                    Mark Attendance <ArrowRightIcon className='w-4 h-4'/>
                    </Link>
                     <Link to='/leave' className='btn-secondary inline-flex items-center justify-center gap-2'>
                    Apply for Leave <ArrowRightIcon className='w-4 h-4'/>
                    </Link>
                </div> */}

            </div>
        </div>
    )
}

export default AdminDashboard