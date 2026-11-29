import React, { useState } from 'react'
import AdminNav from '../components/AdminNav'
import '../styles/AdminDashboard.css'
import shield from '../assets/hero-content-shield.png'

const AdminDashboard = () => {
  const time = new Date().getHours()
  const [activeTab, setActiveTab] = useState('open')

  return (
    <div className='appLayout'>
      <AdminNav />

      <main className='adminDashMain'>
        <div className='adminDashLayout'>

          
          
          
          <div className='adminDashGreet'>
            <div className='adminDashGreetLeft'>
              <span className='adminDashBadge'>Admin Portal</span>
              <h1>
                {time < 12 ? 'Good Morning,' : time < 17 ? 'Good Afternoon,' : 'Good Evening,'} Admin 👋
              </h1>
              <p className='adminDashGreetSub'>Here's what's happening on FairPact today.</p>
            </div>
            <div className='adminDashBanner'>
              <div className='adminDashBannerIcon'>
                <img src={shield} alt='shield' />
              </div>
              <div className='adminDashBannerText'>
                <p className='adminDashBannerTitle'>Platform is running smoothly.</p>
                <p className='adminDashBannerDesc'>All systems operational.</p>
              </div>
            </div>
          </div>

          
          

          <div className='adminPlatformStats'>
            <div className='adminPlatformStat'>
              <h2 className='adminPlatformStatVal'>0</h2>
              <p className='adminPlatformStatLabel'>Total Users</p>
            </div>
            <div className='adminPlatformStat'>
              <h2 className='adminPlatformStatVal'>₦0</h2>
              <p className='adminPlatformStatLabel'>Total Transaction Value</p>
            </div>
            <div className='adminPlatformStat'>
              <h2 className='adminPlatformStatVal'>0</h2>
              <p className='adminPlatformStatLabel'>Active Escrows</p>
            </div>
          </div>

         


          <div className='adminDashStatsGrid'>
            <div className='adminDashStat'>
              <div className='adminDashStatIcon'>
                <span className='material-symbols-outlined'>error</span>
              </div>
              <div className='adminDashStatText'>
                <p className='adminDashStatLabel'>Total Disputes</p>
                <h2 className='adminDashStatValue'>0</h2>
                <p className='adminDashStatSub'>All time</p>
              </div>
            </div>

            <div className='adminDashStat'>
              <div className='adminDashStatIcon'>
                <span className='material-symbols-outlined'>lock_open</span>
              </div>
              <div className='adminDashStatText'>
                <p className='adminDashStatLabel'>Open</p>
                <h2 className='adminDashStatValue'>0</h2>
                <p className='adminDashStatSub'>Unclaimed</p>
              </div>
            </div>

            <div className='adminDashStat'>
              <div className='adminDashStatIcon'>
                <span className='material-symbols-outlined'>schedule</span>
              </div>
              <div className='adminDashStatText'>
                <p className='adminDashStatLabel'>In Progress</p>
                <h2 className='adminDashStatValue'>0</h2>
                <p className='adminDashStatSub'>Being reviewed</p>
              </div>
            </div>

            <div className='adminDashStat'>
              <div className='adminDashStatIcon'>
                <span className='material-symbols-outlined'>check_circle</span>
              </div>
              <div className='adminDashStatText'>
                <p className='adminDashStatLabel'>Resolved</p>
                <h2 className='adminDashStatValue'>0</h2>
                <p className='adminDashStatSub'>All time</p>
              </div>
            </div>
          </div>

          


          <div className='adminDashSection'>
            <div className='adminDashSectionHead'>
              <div className='adminDashTabs'>
                {['open', 'inProgress', 'resolved'].map((tab) => (
                  <div
                    key={tab}
                    className={`adminDashTab ${activeTab === tab ? 'activeAdminTab' : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab === 'open' ? 'Open Disputes' : tab === 'inProgress' ? 'In Progress' : 'Resolved'}
                  </div>
                ))}
              </div>
              <span className='adminDashSeeAll'>View all</span>
            </div>

            <div className='adminDashQueueEmpty'>
              <span className='material-symbols-outlined'>balance</span>
              <h5>No {activeTab === 'open' ? 'open' : activeTab === 'inProgress' ? 'in progress' : 'resolved'} disputes</h5>
              <p>Disputes will appear here when they are filed.</p>
            </div>
          </div>

         

          <div className='adminDashTwoCol'>
            <div className='adminDashSection'>
              <div className='adminDashSectionHead'>
                <span className='adminDashSectionTitle'>Quick Actions</span>
              </div>
              <div className='adminDashActionList'>
                <div className='adminDashActionItem'>
                  <div className='adminDashActionIcon'>
                    <span className='material-symbols-outlined'>group</span>
                  </div>
                  <div>
                    <p className='adminDashActionTitle'>Manage Users</p>
                    <p className='adminDashActionSub'>View and manage all accounts</p>
                  </div>
                  <span className='material-symbols-outlined adminDashActionArrow'>arrow_right_alt</span>
                </div>

                <div className='adminDashActionItem'>
                  <div className='adminDashActionIcon'>
                    <span className='material-symbols-outlined'>delivery_truck_speed</span>
                  </div>
                  <div>
                    <p className='adminDashActionTitle'>Logistics Partners</p>
                    <p className='adminDashActionSub'>Approve or suspend partners</p>
                  </div>
                  <span className='material-symbols-outlined adminDashActionArrow'>arrow_right_alt</span>
                </div>

                <div className='adminDashActionItem'>
                  <div className='adminDashActionIcon'>
                    <span className='material-symbols-outlined'>description</span>
                  </div>
                  <div>
                    <p className='adminDashActionTitle'>View All Escrows</p>
                    <p className='adminDashActionSub'>Monitor platform transactions</p>
                  </div>
                  <span className='material-symbols-outlined adminDashActionArrow'>arrow_right_alt</span>
                </div>
              </div>
            </div>

            <div className='adminDashSection'>
              <div className='adminDashSectionHead'>
                <span className='adminDashSectionTitle'>Recent Users</span>
                <span className='adminDashSeeAll'>See all</span>
              </div>
              <div className='adminDashQueueEmpty'>
                <span className='material-symbols-outlined'>group</span>
                <h5>No users yet</h5>
                <p>Recently registered users will appear here.</p>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}

export default AdminDashboard