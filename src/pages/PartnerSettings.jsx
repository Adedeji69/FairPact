import React, { useState } from 'react'
import PartnerNav from '../components/PartnerNav'
import { useNavigate } from 'react-router-dom'
import '../styles/PartnerSettings.css'

const PartnerSettings = () => {
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('password')
  const [availability, setAvailability] = useState(true)
  const [twoFA, setTwoFA] = useState(false)

  const [emailNotifs, setEmailNotifs] = useState({
    deliveryUpdates: true,
    paymentAlerts: true,
    disputeUpdates: false,
    promotionalEmails: false,
  })

  const [inAppNotifs, setInAppNotifs] = useState({
    newDeliveryRequests: true,
    deliveryUpdates: true,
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
    { key: 'availability', label: 'Availability', icon: 'delivery_truck_speed' },
    { key: 'notifications', label: 'Notifications', icon: 'notifications' },
    { key: 'security', label: 'Privacy & Security', icon: 'security' },
    { key: 'sessions', label: 'Active Sessions', icon: 'devices' },
    { key: 'account', label: 'Account', icon: 'delete' },
  ]

  return (
    <div className='appLayout'>
      <PartnerNav />

      <main className='partnerSettingsMain'>
        <div className='partnerSettingsLayout'>

          <div className='partnerSettingsTop'>
            <p className='backToDash' onClick={() => navigate('/partner/dashboard')}>
              <span className='material-symbols-outlined'>arrow_back</span>
              Back to Dashboard
            </p>
            <h1>Settings</h1>
            <p className='partnerSettingsSub'>Manage your account preferences and security.</p>
          </div>

          <div className='partnerSettingsTwoCol'>

            <div className='partnerSettingsSidebar'>
              {sidebarItems.map((item) => (
                <div
                  key={item.key}
                  className={`partnerSettingsSidebarItem ${activeSection === item.key ? 'activePartnerSidebarItem' : ''} ${item.key === 'account' ? 'dangerPartnerSidebarItem' : ''}`}
                  onClick={() => setActiveSection(item.key)}
                >
                  <span className='material-symbols-outlined'>{item.icon}</span>
                  {item.label}
                </div>
              ))}
            </div>

            <div className='partnerSettingsContent'>

       
              {activeSection === 'password' && (
                <div className='partnerSettingsCard'>
                  <h4 className='partnerSettingsCardTitle'>Change Password</h4>
                  <p className='partnerSettingsCardSub'>Make sure your password is strong and unique.</p>
                  <div className='partnerSettingsFormGroup'>
                    <label>Current Password</label>
                    <input type='password' placeholder='Enter current password' />
                  </div>
                  <div className='partnerSettingsFormGroup'>
                    <label>New Password</label>
                    <input type='password' placeholder='Enter new password' />
                  </div>
                  <div className='partnerSettingsFormGroup'>
                    <label>Confirm New Password</label>
                    <input type='password' placeholder='Confirm new password' />
                  </div>
                  <button className='partnerSettingsSaveBtn'>Update Password</button>
                </div>
              )}

              {activeSection === 'availability' && (
                <div className='partnerSettingsCard'>
                  <h4 className='partnerSettingsCardTitle'>Availability Status</h4>
                  <p className='partnerSettingsCardSub'>Control whether you can receive new delivery requests.</p>
                  <div className='partnerSettingsToggleRow'>
                    <div className='partnerSettingsToggleInfo'>
                      <h6>Online Status</h6>
                      <p>{availability ? 'You are currently online and can receive delivery requests.' : 'You are currently offline and will not receive delivery requests.'}</p>
                    </div>
                    <div
                      className={`partnerSettingsToggle ${availability ? 'partnerToggleOn' : ''}`}
                      onClick={() => setAvailability(!availability)}
                    >
                      <div className='partnerSettingsToggleKnob'></div>
                    </div>
                  </div>
                </div>
              )}


              {activeSection === 'notifications' && (
                <div className='partnerSettingsCard'>
                  <h4 className='partnerSettingsCardTitle'>Notifications</h4>
                  <p className='partnerSettingsCardSub'>Choose what you want to be notified about.</p>

                  <p className='partnerSettingsNotifSection'>Email Notifications</p>
                  {[
                    { key: 'deliveryUpdates', label: 'Delivery Updates', desc: 'Get notified when your delivery status changes' },
                    { key: 'paymentAlerts', label: 'Payment Alerts', desc: 'Get notified when a payment is released to you' },
                    { key: 'disputeUpdates', label: 'Dispute Updates', desc: 'Get notified when a dispute is filed or resolved' },
                    { key: 'promotionalEmails', label: 'Promotional Emails', desc: 'Receive news and updates from FairPact' },
                  ].map((item) => (
                    <div key={item.key} className='partnerSettingsToggleRow'>
                      <div className='partnerSettingsToggleInfo'>
                        <h6>{item.label}</h6>
                        <p>{item.desc}</p>
                      </div>
                      <div
                        className={`partnerSettingsToggle ${emailNotifs[item.key] ? 'partnerToggleOn' : ''}`}
                        onClick={() => toggleEmailNotif(item.key)}
                      >
                        <div className='partnerSettingsToggleKnob'></div>
                      </div>
                    </div>
                  ))}

                  <div className='partnerSettingsDivider'></div>
                  <p className='partnerSettingsNotifSection'>In-App Notifications</p>
                  {[
                    { key: 'newDeliveryRequests', label: 'New Delivery Requests', desc: 'Get notified when a new delivery is available' },
                    { key: 'deliveryUpdates', label: 'Delivery Updates', desc: 'Track your delivery progress in real time' },
                    { key: 'accountActivity', label: 'Account Activity', desc: 'Get notified of any login or account changes' },
                  ].map((item) => (
                    <div key={item.key} className='partnerSettingsToggleRow'>
                      <div className='partnerSettingsToggleInfo'>
                        <h6>{item.label}</h6>
                        <p>{item.desc}</p>
                      </div>
                      <div
                        className={`partnerSettingsToggle ${inAppNotifs[item.key] ? 'partnerToggleOn' : ''}`}
                        onClick={() => toggleInAppNotif(item.key)}
                      >
                        <div className='partnerSettingsToggleKnob'></div>
                      </div>
                    </div>
                  ))}
                </div>
              )}


              {activeSection === 'security' && (
                <div className='partnerSettingsCard'>
                  <h4 className='partnerSettingsCardTitle'>Privacy & Security</h4>
                  <p className='partnerSettingsCardSub'>Manage your account security settings.</p>
                  <div className='partnerSettingsToggleRow'>
                    <div className='partnerSettingsToggleInfo'>
                      <h6>Two-Factor Authentication</h6>
                      <p>Add an extra layer of security to your account</p>
                    </div>
                    <div
                      className={`partnerSettingsToggle ${twoFA ? 'partnerToggleOn' : ''}`}
                      onClick={() => setTwoFA(!twoFA)}
                    >
                      <div className='partnerSettingsToggleKnob'></div>
                    </div>
                  </div>
                </div>
              )}


              {activeSection === 'sessions' && (
                <div className='partnerSettingsCard'>
                  <h4 className='partnerSettingsCardTitle'>Active Sessions</h4>
                  <p className='partnerSettingsCardSub'>These are the devices currently logged into your account.</p>
                  <div className='partnerSettingsSession'>
                    <div className='partnerSettingsSessionInfo'>
                      <div className='partnerSettingsSessionIcon'>
                        <span className='material-symbols-outlined'>laptop</span>
                      </div>
                      <div>
                        <p className='partnerSettingsSessionName'>Chrome — Windows</p>
                        <p className='partnerSettingsSessionDetail'>Lagos, Nigeria • Just now</p>
                      </div>
                    </div>
                    <span className='partnerSettingsCurrentBadge'>Current</span>
                  </div>
                </div>
              )}

              
              
              {activeSection === 'account' && (
                <div className='partnerSettingsDangerCard'>
                  <h4 className='partnerSettingsDangerTitle'>Danger Zone</h4>
                  <p className='partnerSettingsCardSub'>These actions are irreversible. Please be careful.</p>
                  <div className='partnerSettingsDangerRow'>
                    <div>
                      <h6>Deactivate Account</h6>
                      <p>Temporarily disable your account. You can reactivate anytime.</p>
                    </div>
                    <button className='partnerSettingsDeactivateBtn'>Deactivate</button>
                  </div>
                  <div className='partnerSettingsDangerRow'>
                    <div>
                      <h6>Delete Account</h6>
                      <p>Permanently delete your account and all your data.</p>
                    </div>
                    <button className='partnerSettingsDeleteBtn'>Delete Account</button>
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

export default PartnerSettings