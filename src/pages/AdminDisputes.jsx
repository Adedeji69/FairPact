import React, { useState } from 'react'
import AdminNav from '../components/AdminNav'
import { useNavigate } from 'react-router-dom'
import '../styles/AdminDisputes.css'

const AdminDisputes = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('open')

  return (
    <div className='appLayout'>
      <AdminNav />

      <main className='adminDisputesMain'>
        <div className='adminDisputesLayout'>

          <div className='adminDisputesHeader'>
            <div className='adminDisputesHeaderLeft'>
              <p className='backToDash' onClick={() => navigate('/admin/dashboard')}>
                <span className='material-symbols-outlined'>arrow_back</span>
                Back to Dashboard
              </p>
              <h1>Disputes</h1>
              <p className='adminDisputesSubText'>Review and resolve all platform disputes fairly.</p>
            </div>
            <div className='adminDisputesSearch'>
              <span className='material-symbols-outlined'>search</span>
              <input type='text' placeholder='Search by ID or escrow...' />
            </div>
          </div>

          <div className='adminDisputesStatsGrid'>
            <div className='adminDisputesStat'>
              <div className='adminDisputesStatIcon'>
                <span className='material-symbols-outlined'>error</span>
              </div>
              <div className='adminDisputesStatText'>
                <p className='adminDisputesStatLabel'>Total Disputes</p>
                <h2 className='adminDisputesStatValue'>0</h2>
                <p className='adminDisputesStatSub'>All time</p>
              </div>
            </div>

            <div className='adminDisputesStat'>
              <div className='adminDisputesStatIcon'>
                <span className='material-symbols-outlined'>lock_open</span>
              </div>
              <div className='adminDisputesStatText'>
                <p className='adminDisputesStatLabel'>Open</p>
                <h2 className='adminDisputesStatValue'>0</h2>
                <p className='adminDisputesStatSub'>Unclaimed</p>
              </div>
            </div>

            <div className='adminDisputesStat'>
              <div className='adminDisputesStatIcon'>
                <span className='material-symbols-outlined'>schedule</span>
              </div>
              <div className='adminDisputesStatText'>
                <p className='adminDisputesStatLabel'>In Progress</p>
                <h2 className='adminDisputesStatValue'>0</h2>
                <p className='adminDisputesStatSub'>Being reviewed</p>
              </div>
            </div>

            <div className='adminDisputesStat'>
              <div className='adminDisputesStatIcon'>
                <span className='material-symbols-outlined'>check_circle</span>
              </div>
              <div className='adminDisputesStatText'>
                <p className='adminDisputesStatLabel'>Resolved</p>
                <h2 className='adminDisputesStatValue'>0</h2>
                <p className='adminDisputesStatSub'>All time</p>
              </div>
            </div>
          </div>

          <div className='adminDisputesSection'>
            <div className='adminDisputesSectionHead'>
              <div className='adminDisputesTabs'>
                {['open', 'inProgress', 'resolved'].map((tab) => (
                  <div
                    key={tab}
                    className={`adminDisputesTab ${activeTab === tab ? 'activeDisputesTab' : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab === 'open' ? 'Open' : tab === 'inProgress' ? 'In Progress' : 'Resolved'}
                  </div>
                ))}
              </div>
            </div>

            <div className='adminDisputesTableHeader'>
              <div>Dispute ID</div>
              <div>Escrow ID</div>
              <div>Reason</div>
              <div>Buyer</div>
              <div>Seller</div>
              <div>Amount</div>
              <div>Status</div>
              <div>Action</div>
            </div>

            <div className='adminDisputesEmpty'>
              <span className='material-symbols-outlined'>balance</span>
              <h5>No {activeTab === 'open' ? 'open' : activeTab === 'inProgress' ? 'in progress' : 'resolved'} disputes</h5>
              <p>Disputes will appear here when they are filed.</p>
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}

export default AdminDisputes