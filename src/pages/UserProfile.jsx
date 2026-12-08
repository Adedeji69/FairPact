import React, { useState } from 'react'
import DashboardNav from '../components/DashboardNav'
import { useNavigate } from 'react-router-dom'
import '../styles/UserProfile.css'

const UserProfile = () => {
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('personal')

  return (
    <div className='appLayout'>
      <DashboardNav />

      <main className='userProfileMain'>
        <div className='userProfileLayout'>

          <p className='backToDash' onClick={() => navigate('/user/dashboard')}>
            <span className='material-symbols-outlined'>arrow_back</span>
            Back to Dashboard
          </p>

          <p className='userProfileSubText'>Manage your personal information and account details.</p>

          <div className='userProfileTwoCol'>

            <div className='userProfileSidebar'>
              <div className='userProfileAvatarSection'>
                <div className='userProfileAvatar'>U</div>
                <p className='userProfileName'>User</p>
                <p className='userProfileEmail'>User Email</p>
                <button className='userProfileUploadBtn'>Upload Photo</button>
              </div>

              <div className='userProfileSideNav'>
                <div
                  className={`userProfileSideNavItem ${activeSection === 'personal' ? 'activeProfileNav' : ''}`}
                  onClick={() => setActiveSection('personal')}
                >
                  <span className='material-symbols-outlined'>person</span>
                  Personal Info
                </div>
                <div
                  className={`userProfileSideNavItem ${activeSection === 'bank' ? 'activeProfileNav' : ''}`}
                  onClick={() => setActiveSection('bank')}
                >
                  <span className='material-symbols-outlined'>account_balance</span>
                  Bank Account
                </div>
              </div>
            </div>

            <div className='userProfileContent'>



              {activeSection === 'personal' && (
                <div className='userProfileCard'>
                  <h5 className='userProfileCardTitle'>Personal Information</h5>
                  <div className='userProfileDivider'></div>

                  <div className='userProfileFormRow'>
                    <div className='userProfileFormGroup'>
                      <label>First Name</label>
                      <input type='text' placeholder='John' />
                    </div>
                    <div className='userProfileFormGroup'>
                      <label>Last Name</label>
                      <input type='text' placeholder='Doe' />
                    </div>
                  </div>

                  <div className='userProfileFormRow'>
                    <div className='userProfileFormGroup'>
                      <label>Email Address</label>
                      <input type='email' placeholder='Your@email.com' />
                    </div>
                    <div className='userProfileFormGroup'>
                      <label>Phone Number</label>
                      <input type='tel' placeholder='+234 801 234 5678' />
                    </div>
                  </div>

                  <div className='userProfileFormRow'>
                    <div className='userProfileFormGroup'>
                      <label>Date of Birth</label>
                      <input type='date' />
                    </div>
                    <div className='userProfileFormGroup'>
                      <label>Gender</label>
                      <select>
                        <option>Select gender</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <div className='userProfileFormRow'>
                    <div className='userProfileFormGroup'>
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
                    <div className='userProfileFormGroup'>
                      <label>City</label>
                      <input type='text' placeholder='Enter your city' />
                    </div>
                  </div>

                  <button className='userProfileSaveBtn'>Save Changes</button>
                </div>
              )}

             
             
              {activeSection === 'bank' && (
                <div className='userProfileCard'>
                  <h5 className='userProfileCardTitle'>Bank Account</h5>
                  <div className='userProfileDivider'></div>

                  <div className='userProfileBankAlert'>
                    <span className='material-symbols-outlined'>info</span>
                    <p>No bank account linked. Add one to send and receive payments.</p>
                  </div>

                  <div className='userProfileFormGroup'>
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

                  <div className='userProfileFormGroup'>
                    <label>Account Number</label>
                    <input type='text' placeholder='Enter 10-digit account number' />
                  </div>

                  <div className='userProfileFormGroup'>
                    <label>Account Name</label>
                    <input type='text' placeholder='Auto-filled after verification' disabled />
                  </div>

                  <button className='userProfileSaveBtn'>Add Bank Account</button>
                </div>
              )}

            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default UserProfile
