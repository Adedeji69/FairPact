import React, { useState } from 'react'
import AdminNav from '../components/AdminNav'
import { useNavigate } from 'react-router-dom'
import '../styles/AdminEscrows.css'

const AdminEscrows = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('all')

  return (
    <div className='appLayout'>
      <AdminNav />

      <main className='adminEscrowsMain'>
        <div className='adminEscrowsLayout'>

          <div className='adminEscrowsHeader'>
            <div className='adminEscrowsHeaderLeft'>
              <p className='backToDash' onClick={() => navigate('/admin/dashboard')}>
                <span className='material-symbols-outlined'>arrow_back</span>
                Back to Dashboard
              </p>
              <h1>Escrows</h1>
              <p className='adminEscrowsSubText'>Monitor all escrow transactions across the platform.</p>
            </div>
            <div className='adminEscrowsSearch'>
              <span className='material-symbols-outlined'>search</span>
              <input type='text' placeholder='Search by ID or amount...' />
            </div>
          </div>

          <div className='adminEscrowsStatsGrid'>
            <div className='adminEscrowsStat'>
              <div className='adminEscrowsStatIcon'>
                <span className='material-symbols-outlined'>description</span>
              </div>
              <div className='adminEscrowsStatText'>
                <p className='adminEscrowsStatLabel'>Total Escrows</p>
                <h2 className='adminEscrowsStatValue'>0</h2>
                <p className='adminEscrowsStatSub'>All time</p>
              </div>
            </div>

            <div className='adminEscrowsStat'>
              <div className='adminEscrowsStatIcon'>
                <span className='material-symbols-outlined'>schedule</span>
              </div>
              <div className='adminEscrowsStatText'>
                <p className='adminEscrowsStatLabel'>Active</p>
                <h2 className='adminEscrowsStatValue'>0</h2>
                <p className='adminEscrowsStatSub'>In progress</p>
              </div>
            </div>

            <div className='adminEscrowsStat'>
              <div className='adminEscrowsStatIcon'>
                <span className='material-symbols-outlined'>check_circle</span>
              </div>
              <div className='adminEscrowsStatText'>
                <p className='adminEscrowsStatLabel'>Completed</p>
                <h2 className='adminEscrowsStatValue'>0</h2>
                <p className='adminEscrowsStatSub'>All time</p>
              </div>
            </div>

            <div className='adminEscrowsStat'>
              <div className='adminEscrowsStatIcon'>
                <span className='material-symbols-outlined'>database</span>
              </div>
              <div className='adminEscrowsStatText'>
                <p className='adminEscrowsStatLabel'>Total Value</p>
                <h2 className='adminEscrowsStatValue'>₦0</h2>
                <p className='adminEscrowsStatSub'>All time</p>
              </div>
            </div>
          </div>

          <div className='adminEscrowsSection'>
            <div className='adminEscrowsSectionHead'>
              <div className='adminEscrowsTabs'>
                {['all', 'active', 'pending', 'completed', 'disputed'].map((tab) => (
                  <div
                    key={tab}
                    className={`adminEscrowsTab ${activeTab === tab ? 'activeEscrowsTab' : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </div>
                ))}
              </div>
            </div>

            <div className='adminEscrowsTableHeader'>
              <div>Escrow ID</div>
              <div>Item</div>
              <div>Buyer</div>
              <div>Seller</div>
              <div>Amount</div>
              <div>Status</div>
              <div>Action</div>
            </div>

            <div className='adminEscrowsEmpty'>
              <span className='material-symbols-outlined'>description</span>
              <h5>No escrows yet</h5>
              <p>Escrow transactions will appear here.</p>
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}

export default AdminEscrows