import React, { useEffect, useState } from 'react'
import { dummyEmployeeDashboardData } from '../assets/assets'
import Loading from '../components/Loading'
import EmployeeDashboard from '../components/EmployeeDashboard'

const Dashboard = () => {

  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {

    setData(dummyEmployeeDashboardData)
    setTimeout(() => {
      setLoading(false)
    }, 1000)
  }, [])

  if (loading) {
    return <Loading />;
  }
  if (!data) return <p className='text-danger'>failed to load data ....</p>

  if (data.role === 'ADMIN') {
    return <p>Admin dashboard</p>;
  } else {
    return <EmployeeDashboard data={data} />;
  }


}

export default Dashboard