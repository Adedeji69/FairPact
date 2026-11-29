import React, { useState } from 'react'
import AdminNav from '../components/AdminNav'
import { useNavigate } from 'react-router-dom'
import '../styles/AdminUsers.css'

const AdminUsers = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('all')

  return (
    <div className='appLayout'>
      <AdminNav />

      <main className='adminUsersMain'>
        <div className='adminUsersLayout'>

          <div className='adminUsersHeader'>
            <div className='adminUsersHeaderLeft'>
              <p className='backToDash' onClick={() => navigate('/admin/dashboard')}>
                <span className='material-symbols-outlined'>arrow_back</span>
                Back to Dashboard
              </p>
              <h1>Users</h1>
              <p className='adminUsersSubText'>Manage all registered buyers and sellers on FairPact.</p>
            </div>
            <div className='adminUsersSearch'>
              <span className='material-symbols-outlined'>search</span>
              <input type='text' placeholder='Search by name or email...' />
            </div>
          </div>

          <div className='adminUsersStatsGrid'>
            <div className='adminUsersStat'>
              <div className='adminUsersStatIcon'>
                <span className='material-symbols-outlined'>group</span>
              </div>
              <div className='adminUsersStatText'>
                <p className='adminUsersStatLabel'>Total Users</p>
                <h2 className='adminUsersStatValue'>0</h2>
                <p className='adminUsersStatSub'>Registered</p>
              </div>
            </div>

            <div className='adminUsersStat'>
              <div className='adminUsersStatIcon'>
                <span className='material-symbols-outlined'>person_check</span>
              </div>
              <div className='adminUsersStatText'>
                <p className='adminUsersStatLabel'>Active</p>
                <h2 className='adminUsersStatValue'>0</h2>
                <p className='adminUsersStatSub'>Currently active</p>
              </div>
            </div>

            <div className='adminUsersStat'>
              <div className='adminUsersStatIcon'>
                <span className='material-symbols-outlined'>person_off</span>
              </div>
              <div className='adminUsersStatText'>
                <p className='adminUsersStatLabel'>Suspended</p>
                <h2 className='adminUsersStatValue'>0</h2>
                <p className='adminUsersStatSub'>Restricted accounts</p>
              </div>
            </div>

            <div className='adminUsersStat'>
              <div className='adminUsersStatIcon'>
                <span className='material-symbols-outlined'>calendar_month</span>
              </div>
              <div className='adminUsersStatText'>
                <p className='adminUsersStatLabel'>New This Month</p>
                <h2 className='adminUsersStatValue'>0</h2>
                <p className='adminUsersStatSub'>November 2026</p>
              </div>
            </div>
          </div>

          <div className='adminUsersSection'>
            <div className='adminUsersSectionHead'>
              <div className='adminUsersTabs'>
                {['all', 'active', 'suspended'].map((tab) => (
                  <div
                    key={tab}
                    className={`adminUsersTab ${activeTab === tab ? 'activeUsersTab' : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab === 'all' ? 'All' : tab === 'active' ? 'Active' : 'Suspended'}
                  </div>
                ))}
              </div>
            </div>

            <div className='adminUsersTableHeader'>
              <div>Name</div>
              <div>Email</div>
              <div>Phone</div>
              <div>Joined</div>
              <div>Status</div>
              <div>Actions</div>
            </div>

            <div className='adminUsersEmpty'>
              <span className='material-symbols-outlined'>group</span>
              <h5>No users yet</h5>
              <p>Registered users will appear here.</p>
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}

export default AdminUsers