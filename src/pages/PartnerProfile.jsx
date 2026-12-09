import React, { useState } from 'react'
import PartnerNav from '../components/PartnerNav'
import { useNavigate } from 'react-router-dom'
import '../styles/PartnerProfile.css'

const PartnerProfile = () => {
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('personal')
  const [partnerType, setPartnerType] = useState('individual')

  return (
    <div className='appLayout'>
      <PartnerNav />

      <main className='partnerProfileMain'>
        <div className='partnerProfileLayout'>

          <p className='backToDash' onClick={() => navigate('/partner/dashboard')}>
            <span className='material-symbols-outlined'>arrow_back</span>
            Back to Dashboard
          </p>

          <p className='partnerProfileSubText'>Manage your personal information and verification details.</p>

          <div className='partnerProfileTwoCol'>

            {/* Sidebar */}
            <div className='partnerProfileSidebar'>
              <div className='partnerProfileAvatarSection'>
                <div className='partnerProfileAvatar'>P</div>
                <p className='partnerProfileName'>Partner</p>
                <p className='partnerProfileEmail'>Partner Email</p>
                <button className='partnerProfileUploadBtn'>Upload Photo</button>
                <div className='partnerProfileUnverifiedBadge'>⚠ Not Verified</div>
              </div>

              <div className='partnerProfileSideNav'>
                <div
                  className={`partnerProfileSideNavItem ${activeSection === 'personal' ? 'activePartnerProfileNav' : ''}`}
                  onClick={() => setActiveSection('personal')}
                >
                  <span className='material-symbols-outlined'>person</span>
                  Personal Info
                </div>
                <div
                  className={`partnerProfileSideNavItem ${activeSection === 'verification' ? 'activePartnerProfileNav' : ''}`}
                  onClick={() => setActiveSection('verification')}
                >
                  <span className='material-symbols-outlined'>verified_user</span>
                  Verification
                </div>
                <div
                  className={`partnerProfileSideNavItem ${activeSection === 'bank' ? 'activePartnerProfileNav' : ''}`}
                  onClick={() => setActiveSection('bank')}
                >
                  <span className='material-symbols-outlined'>account_balance</span>
                  Bank Account
                </div>
              </div>
            </div>

            {/* Content */}
            <div className='partnerProfileContent'>

              {/* Personal Info */}
              {activeSection === 'personal' && (
                <div className='partnerProfileCard'>
                  <h5 className='partnerProfileCardTitle'>Personal Information</h5>
                  <div className='partnerProfileDivider'></div>

                  <div className='partnerProfileFormRow'>
                    <div className='partnerProfileFormGroup'>
                      <label>Full Name</label>
                      <input type='text' placeholder='Enter your full name' />
                    </div>
                    <div className='partnerProfileFormGroup'>
                      <label>Phone Number</label>
                      <input type='tel' placeholder='+234 801 234 5678' />
                    </div>
                  </div>

                  <div className='partnerProfileFormGroup'>
                    <label>Email Address</label>
                    <input type='email' placeholder='Your@email.com' />
                  </div>

                  <div className='partnerProfileFormGroup'>
                    <label>Partner Type</label>
                    <div className='partnerTypeRow'>
                      <div
                        className={`partnerTypeCard ${partnerType === 'individual' ? 'selectedPartnerType' : ''}`}
                        onClick={() => setPartnerType('individual')}
                      >
                        <span className='material-symbols-outlined'>directions_bike</span>
                        <div>
                          <p className='partnerTypeTitle'>Individual Rider</p>
                          <p className='partnerTypeDesc'>I deliver orders personally</p>
                        </div>
                      </div>
                      <div
                        className={`partnerTypeCard ${partnerType === 'company' ? 'selectedPartnerType' : ''}`}
                        onClick={() => setPartnerType('company')}
                      >
                        <span className='material-symbols-outlined'>business</span>
                        <div>
                          <p className='partnerTypeTitle'>Logistics Company</p>
                          <p className='partnerTypeDesc'>I represent a logistics business</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className='partnerProfileFormGroup'>
                    <label>Vehicle Type</label>
                    <select>
                      <option>Select vehicle type</option>
                      <option>Motorcycle</option>
                      <option>Car</option>
                      <option>Van</option>
                      <option>Truck</option>
                    </select>
                  </div>

                  <div className='partnerProfileFormRow'>
                    <div className='partnerProfileFormGroup'>
                      <label>State</label>
                      <select>
                        <option>Select state</option>
                        <option>Lagos</option>
                        <option>Abuja</option>
                        <option>Rivers</option>
                        <option>Ogun</option>
                        <option>Oyo</option>
                        <option>Kano</option>
                      </select>
                    </div>
                    <div className='partnerProfileFormGroup'>
                      <label>City</label>
                      <input type='text' placeholder='Enter your city' />
                    </div>
                  </div>

                  <button className='partnerProfileSaveBtn'>Save Changes</button>
                </div>
              )}

              {/* Verification */}
              {activeSection === 'verification' && (
                <div className='partnerProfileCard'>
                  <h5 className='partnerProfileCardTitle'>Verification Documents</h5>
                  <div className='partnerProfileDivider'></div>

                  <div className='partnerProfileVerifyAlert'>
                    <span className='material-symbols-outlined'>info</span>
                    <p>
                      {partnerType === 'individual'
                        ? 'Submit your NIN to get verified and start accepting deliveries.'
                        : 'Submit your CAC number to get verified and start accepting deliveries.'}
                    </p>
                  </div>

                  {partnerType === 'individual' ? (
                    <div className='partnerProfileFormGroup'>
                      <label>NIN (National Identity Number)</label>
                      <input type='text' placeholder='Enter your 11-digit NIN' maxLength={11} />
                      <span className='partnerProfileFieldHint'>Your NIN is used to verify your identity.</span>
                    </div>
                  ) : (
                    <div className='partnerProfileFormGroup'>
                      <label>CAC Number</label>
                      <input type='text' placeholder='Enter your CAC registration number' />
                      <span className='partnerProfileFieldHint'>Your CAC number is used to verify your business registration.</span>
                    </div>
                  )}

                  <button className='partnerProfileSaveBtn'>Submit for Verification</button>
                </div>
              )}

              {/* Bank Account */}
              {activeSection === 'bank' && (
                <div className='partnerProfileCard'>
                  <h5 className='partnerProfileCardTitle'>Bank Account</h5>
                  <div className='partnerProfileDivider'></div>

                  <div className='partnerProfileBankAlert'>
                    <span className='material-symbols-outlined'>info</span>
                    <p>No bank account linked. Add one to receive your earnings.</p>
                  </div>

                  <div className='partnerProfileFormGroup'>
                    <label>Bank Name</label>
                    <select>
                      <option>Select your bank</option>
                      <option>Access Bank</option>
                      <option>First Bank</option>
                      <option>GTBank</option>
                      <option>UBA</option>
                      <option>Zenith Bank</option>
                      <option>Opay</option>
                      <option>Kuda Bank</option>
                      <option>Moniepoint</option>
                    </select>
                  </div>

                  <div className='partnerProfileFormGroup'>
                    <label>Account Number</label>
                    <input type='text' placeholder='Enter 10-digit account number' maxLength={10} />
                  </div>

                  <div className='partnerProfileFormGroup'>
                    <label>Account Name</label>
                    <input type='text' placeholder='Auto-filled after verification' disabled />
                  </div>

                  <button className='partnerProfileSaveBtn'>Add Bank Account</button>
                </div>
              )}

            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default PartnerProfile