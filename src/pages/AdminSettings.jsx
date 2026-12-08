import React, { useState } from 'react'
import AdminNav from '../components/AdminNav'
import { useNavigate } from 'react-router-dom'
import '../styles/AdminSettings.css'

const AdminSettings = () => {
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('password')
  const [twoFA, setTwoFA] = useState(false)

  const [emailNotifs, setEmailNotifs] = useState({
    disputeUpdates: true,
    platformAlerts: true,
    promotionalEmails: false,
  })

  const [inAppNotifs, setInAppNotifs] = useState({
    newDisputes: true,
    userActivity: true,
    accountActivity: true,
  })

  const toggleEmailNotif = (key) => {
    setEmailNotifs(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const toggleInAppNotif = (key) => {
    setInAppNotifs(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const sidebarItems = [
    { key: 'password', label: 'Password', icon: 'lock' },
    { key: 'notifications', label: 'Notifications', icon: 'notifications' },
    { key: 'security', label: 'Privacy & Security', icon: 'security' },
    { key: 'sessions', label: 'Active Sessions', icon: 'devices' },
  ]

  return (
    <div className='appLayout'>
      <AdminNav />

      <main className='adminSettingsMain'>
        <div className='adminSettingsLayout'>

          <div className='adminSettingsTop'>
            <p className='backToDash' onClick={() => navigate('/admin/dashboard')}>
              <span className='material-symbols-outlined'>arrow_back</span>
              Back to Dashboard
            </p>
            <h1>Settings</h1>
            <p className='adminSettingsSub'>Manage your account preferences and security.</p>
          </div>

          <div className='adminSettingsTwoCol'>

            <div className='adminSettingsSidebar'>
              {sidebarItems.map((item) => (
                <div
                  key={item.key}
                  className={`adminSettingsSidebarItem ${activeSection === item.key ? 'activeAdminSidebarItem' : ''}`}
                  onClick={() => setActiveSection(item.key)}
                >
                  <span className='material-symbols-outlined'>{item.icon}</span>
                  {item.label}
                </div>
              ))}
            </div>

            <div className='adminSettingsContent'>

              
              
              {activeSection === 'password' && (
                <div className='adminSettingsCard'>
                  <h4 className='adminSettingsCardTitle'>Change Password</h4>
                  <p className='adminSettingsCardSub'>Make sure your password is strong and unique.</p>
                  <div className='adminSettingsFormGroup'>
                    <label>Current Password</label>
                    <input type='password' placeholder='Enter current password' />
                  </div>
                  <div className='adminSettingsFormGroup'>
                    <label>New Password</label>
                    <input type='password' placeholder='Enter new password' />
                  </div>
                  <div className='adminSettingsFormGroup'>
                    <label>Confirm New Password</label>
                    <input type='password' placeholder='Confirm new password' />
                  </div>
                  <button className='adminSettingsSaveBtn'>Update Password</button>
                </div>
              )}

              
              
              {activeSection === 'notifications' && (
                <div className='adminSettingsCard'>
                  <h4 className='adminSettingsCardTitle'>Notifications</h4>
                  <p className='adminSettingsCardSub'>Choose what you want to be notified about.</p>

                  <p className='adminSettingsNotifSection'>Email Notifications</p>
                  {[
                    { key: 'disputeUpdates', label: 'Dispute Updates', desc: 'Get notified when a new dispute is filed' },
                    { key: 'platformAlerts', label: 'Platform Alerts', desc: 'Get notified about important platform activity' },
                    { key: 'promotionalEmails', label: 'Promotional Emails', desc: 'Receive news and updates from FairPact' },
                  ].map((item) => (
                    <div key={item.key} className='adminSettingsToggleRow'>
                      <div className='adminSettingsToggleInfo'>
                        <h6>{item.label}</h6>
                        <p>{item.desc}</p>
                      </div>
                      <div
                        className={`adminSettingsToggle ${emailNotifs[item.key] ? 'adminToggleOn' : ''}`}
                        onClick={() => toggleEmailNotif(item.key)}
                      >
                        <div className='adminSettingsToggleKnob'></div>
                      </div>
                    </div>
                  ))}

                  <div className='adminSettingsDivider'></div>
                  <p className='adminSettingsNotifSection'>In-App Notifications</p>
                  {[
                    { key: 'newDisputes', label: 'New Disputes', desc: 'Get notified when a new dispute needs attention' },
                    { key: 'userActivity', label: 'User Activity', desc: 'Get notified of suspicious user activity' },
                    { key: 'accountActivity', label: 'Account Activity', desc: 'Get notified of any login or account changes' },
                  ].map((item) => (
                    <div key={item.key} className='adminSettingsToggleRow'>
                      <div className='adminSettingsToggleInfo'>
                        <h6>{item.label}</h6>
                        <p>{item.desc}</p>
                      </div>
                      <div
                        className={`adminSettingsToggle ${inAppNotifs[item.key] ? 'adminToggleOn' : ''}`}
                        onClick={() => toggleInAppNotif(item.key)}
                      >
                        <div className='adminSettingsToggleKnob'></div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              
              
              {activeSection === 'security' && (
                <div className='adminSettingsCard'>
                  <h4 className='adminSettingsCardTitle'>Privacy & Security</h4>
                  <p className='adminSettingsCardSub'>Manage your account security settings.</p>
                  <div className='adminSettingsToggleRow'>
                    <div className='adminSettingsToggleInfo'>
                      <h6>Two-Factor Authentication</h6>
                      <p>Add an extra layer of security to your account</p>
                    </div>
                    <div
                      className={`adminSettingsToggle ${twoFA ? 'adminToggleOn' : ''}`}
                      onClick={() => setTwoFA(!twoFA)}
                    >
                      <div className='adminSettingsToggleKnob'></div>
                    </div>
                  </div>
                </div>
              )}

              
              
              {activeSection === 'sessions' && (
                <div className='adminSettingsCard'>
                  <h4 className='adminSettingsCardTitle'>Active Sessions</h4>
                  <p className='adminSettingsCardSub'>These are the devices currently logged into your account.</p>
                  <div className='adminSettingsSession'>
                    <div className='adminSettingsSessionInfo'>
                      <div className='adminSettingsSessionIcon'>
                        <span className='material-symbols-outlined'>laptop</span>
                      </div>
                      <div>
                        <p className='adminSettingsSessionName'>Chrome — Windows</p>
                        <p className='adminSettingsSessionDetail'>Lagos, Nigeria • Just now</p>
                      </div>
                    </div>
                    <span className='adminSettingsCurrentBadge'>Current</span>
                  </div>
                </div>
              )}


            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default AdminSettings