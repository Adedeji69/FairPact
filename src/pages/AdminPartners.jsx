import React, { useState } from 'react'
import AdminNav from '../components/AdminNav'
import { useNavigate } from 'react-router-dom'
import '../styles/AdminPartners.css'

const AdminPartners = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('all')

  return (
    <div className='appLayout'>
      <AdminNav />

      <main className='adminPartnersMain'>
        <div className='adminPartnersLayout'>

          <div className='adminPartnersHeader'>
            <div className='adminPartnersHeaderLeft'>
              <p className='backToDash' onClick={() => navigate('/admin/dashboard')}>
                <span className='material-symbols-outlined'>arrow_back</span>
                Back to Dashboard
              </p>
              <h1>Logistics Partners</h1>
              <p className='adminPartnersSubText'>Manage and verify all delivery partners on FairPact.</p>
            </div>
            <div className='adminPartnersSearch'>
              <span className='material-symbols-outlined'>search</span>
              <input type='text' placeholder='Search by name or email...' />
            </div>
          </div>

          <div className='adminPartnersStatsGrid'>
            <div className='adminPartnersStat'>
              <div className='adminPartnersStatIcon'>
                <span className='material-symbols-outlined'>delivery_truck_speed</span>
              </div>
              <div className='adminPartnersStatText'>
                <p className='adminPartnersStatLabel'>Total Partners</p>
                <h2 className='adminPartnersStatValue'>0</h2>
                <p className='adminPartnersStatSub'>Registered</p>
              </div>
            </div>

            <div className='adminPartnersStat'>
              <div className='adminPartnersStatIcon'>
                <span className='material-symbols-outlined'>check_circle</span>
              </div>
              <div className='adminPartnersStatText'>
                <p className='adminPartnersStatLabel'>Active</p>
                <h2 className='adminPartnersStatValue'>0</h2>
                <p className='adminPartnersStatSub'>Verified</p>
              </div>
            </div>

            <div className='adminPartnersStat'>
              <div className='adminPartnersStatIcon'>
                <span className='material-symbols-outlined'>schedule</span>
              </div>
              <div className='adminPartnersStatText'>
                <p className='adminPartnersStatLabel'>Pending Verification</p>
                <h2 className='adminPartnersStatValue'>0</h2>
                <p className='adminPartnersStatSub'>Awaiting review</p>
              </div>
            </div>

            <div className='adminPartnersStat'>
              <div className='adminPartnersStatIcon'>
                <span className='material-symbols-outlined'>person_off</span>
              </div>
              <div className='adminPartnersStatText'>
                <p className='adminPartnersStatLabel'>Suspended</p>
                <h2 className='adminPartnersStatValue'>0</h2>
                <p className='adminPartnersStatSub'>Restricted</p>
              </div>
            </div>
          </div>

          <div className='adminPartnersSection'>
            <div className='adminPartnersSectionHead'>
              <div className='adminPartnersTabs'>
                {['all', 'active', 'pending', 'suspended'].map((tab) => (
                  <div
                    key={tab}
                    className={`adminPartnersTab ${activeTab === tab ? 'activePartnersTab' : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab === 'pending' ? 'Pending Verification' : tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </div>
                ))}
              </div>
            </div>

            <div className='adminPartnersTableHeader'>
              <div>Name</div>
              <div>Email</div>
              <div>Phone</div>
              <div>Joined</div>
              <div>Status</div>
              <div>Actions</div>
            </div>

            <div className='adminPartnersEmpty'>
              <span className='material-symbols-outlined'>delivery_truck_speed</span>
              <h5>No partners yet</h5>
              <p>Registered logistics partners will appear here.</p>
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}

export default AdminPartners