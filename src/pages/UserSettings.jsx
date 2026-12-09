import React, { useState } from 'react'
import DashboardNav from '../components/DashboardNav'
import { useNavigate } from 'react-router-dom'
import '../styles/UserSettings.css'

const UserSettings = () => {
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('password')

  const [emailNotifs, setEmailNotifs] = useState({
    escrowUpdates: true,
    paymentAlerts: true,
    disputeUpdates: false,
    promotionalEmails: false,
  })

  const [inAppNotifs, setInAppNotifs] = useState({
    escrowInvitations: true,
    deliveryUpdates: true,
    accountActivity: true,
  })

  const [twoFA, setTwoFA] = useState(false)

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
    { key: 'account', label: 'Account', icon: 'delete' },
  ]

  return (
    <div className='appLayout'>
      <DashboardNav />

      <main className='userSettingsMain'>
        <div className='userSettingsLayout'>

          <div className='userSettingsTop'>
            <p className='backToDash' onClick={() => navigate('/user/dashboard')}>
              <span className='material-symbols-outlined'>arrow_back</span>
              Back to Dashboard
            </p>
            <h1>Settings</h1>
            <p className='userSettingsSub'>Manage your account preferences and security.</p>
          </div>

          <div className='userSettingsTwoCol'>

           
           
            <div className='userSettingsSidebar'>
              {sidebarItems.map((item) => (
                <div
                  key={item.key}
                  className={`userSettingsSidebarItem ${activeSection === item.key ? 'activeSidebarItem' : ''} ${item.key === 'account' ? 'dangerSidebarItem' : ''}`}
                  onClick={() => setActiveSection(item.key)}
                >
                  <span className='material-symbols-outlined'>{item.icon}</span>
                  {item.label}
                </div>
              ))}
            </div>

            {/* Content */}
            <div className='userSettingsContent'>

              {/* Password */}
              {activeSection === 'password' && (
                <div className='userSettingsCard'>
                  <h4 className='userSettingsCardTitle'>Change Password</h4>
                  <p className='userSettingsCardSub'>Make sure your password is strong and unique.</p>
                  <div className='userSettingsFormGroup'>
                    <label>Current Password</label>
                    <input type='password' placeholder='Enter current password' />
                  </div>
                  <div className='userSettingsFormGroup'>
                    <label>New Password</label>
                    <input type='password' placeholder='Enter new password' />
                  </div>
                  <div className='userSettingsFormGroup'>
                    <label>Confirm New Password</label>
                    <input type='password' placeholder='Confirm new password' />
                  </div>
                  <button className='userSettingsSaveBtn'>Update Password</button>
                </div>
              )}

              {/* Notifications */}
              {activeSection === 'notifications' && (
                <div className='userSettingsCard'>
                  <h4 className='userSettingsCardTitle'>Notifications</h4>
                  <p className='userSettingsCardSub'>Choose what you want to be notified about.</p>

                  <p className='userSettingsNotifSection'>Email Notifications</p>

                  {[
                    { key: 'escrowUpdates', label: 'Escrow Updates', desc: 'Get notified when your escrow status changes' },
                    { key: 'paymentAlerts', label: 'Payment Alerts', desc: 'Get notified for payments and releases' },
                    { key: 'disputeUpdates', label: 'Dispute Updates', desc: 'Get notified when a dispute is filed or resolved' },
                    { key: 'promotionalEmails', label: 'Promotional Emails', desc: 'Receive news and updates from FairPact' },
                  ].map((item) => (
                    <div key={item.key} className='userSettingsToggleRow'>
                      <div className='userSettingsToggleInfo'>
                        <h6>{item.label}</h6>
                        <p>{item.desc}</p>
                      </div>
                      <div
                        className={`userSettingsToggle ${emailNotifs[item.key] ? 'toggleOn' : ''}`}
                        onClick={() => toggleEmailNotif(item.key)}
                      >
                        <div className='userSettingsToggleKnob'></div>
                      </div>
                    </div>
                  ))}

                  <div className='userSettingsDivider'></div>
                  <p className='userSettingsNotifSection'>In-App Notifications</p>

                  {[
                    { key: 'escrowInvitations', label: 'New Escrow Invitations', desc: 'Get notified when someone invites you to an escrow' },
                    { key: 'deliveryUpdates', label: 'Delivery Updates', desc: 'Track your delivery progress in real time' },
                    { key: 'accountActivity', label: 'Account Activity', desc: 'Get notified of any login or account changes' },
                  ].map((item) => (
                    <div key={item.key} className='userSettingsToggleRow'>
                      <div className='userSettingsToggleInfo'>
                        <h6>{item.label}</h6>
                        <p>{item.desc}</p>
                      </div>
                      <div
                        className={`userSettingsToggle ${inAppNotifs[item.key] ? 'toggleOn' : ''}`}
                        onClick={() => toggleInAppNotif(item.key)}
                      >
                        <div className='userSettingsToggleKnob'></div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Security */}
              {activeSection === 'security' && (
                <div className='userSettingsCard'>
                  <h4 className='userSettingsCardTitle'>Privacy & Security</h4>
                  <p className='userSettingsCardSub'>Manage your account security settings.</p>
                  <div className='userSettingsToggleRow'>
                    <div className='userSettingsToggleInfo'>
                      <h6>Two-Factor Authentication</h6>
                      <p>Add an extra layer of security to your account</p>
                    </div>
                    <div
                      className={`userSettingsToggle ${twoFA ? 'toggleOn' : ''}`}
                      onClick={() => setTwoFA(!twoFA)}
                    >
                      <div className='userSettingsToggleKnob'></div>
                    </div>
                  </div>
                </div>
              )}

              {/* Sessions */}
              {activeSection === 'sessions' && (
                <div className='userSettingsCard'>
                  <h4 className='userSettingsCardTitle'>Active Sessions</h4>
                  <p className='userSettingsCardSub'>These are the devices currently logged into your account.</p>
                  <div className='userSettingsSession'>
                    <div className='userSettingsSessionInfo'>
                      <div className='userSettingsSessionIcon'>
                        <span className='material-symbols-outlined'>laptop</span>
                      </div>
                      <div>
                        <p className='userSettingsSessionName'>Chrome — Windows</p>
                        <p className='userSettingsSessionDetail'>Lagos, Nigeria • Just now</p>
                      </div>
                    </div>
                    <span className='userSettingsCurrentBadge'>Current</span>
                  </div>
                </div>
              )}

              {/* Account */}
              {activeSection === 'account' && (
                <div className='userSettingsDangerCard'>
                  <h4 className='userSettingsDangerTitle'>Danger Zone</h4>
                  <p className='userSettingsCardSub'>These actions are irreversible. Please be careful.</p>
                  <div className='userSettingsDangerRow'>
                    <div>
                      <h6>Deactivate Account</h6>
                      <p>Temporarily disable your account. You can reactivate anytime.</p>
                    </div>
                    <button className='userSettingsDeactivateBtn'>Deactivate</button>
                  </div>
                  <div className='userSettingsDangerRow'>
                    <div>
                      <h6>Delete Account</h6>
                      <p>Permanently delete your account and all your data.</p>
                    </div>
                    <button className='userSettingsDeleteBtn'>Delete Account</button>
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

export default UserSettings