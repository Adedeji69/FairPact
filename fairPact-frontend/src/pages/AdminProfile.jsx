import React, { useState } from 'react'
import AdminNav from '../components/AdminNav'
import { useNavigate } from 'react-router-dom'
import '../styles/AdminProfile.css'

const AdminProfile = () => {
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('personal')

  return (
    <div className='appLayout'>
      <AdminNav />

      <main className='adminProfileMain'>
        <div className='adminProfileLayout'>

          <p className='backToDash' onClick={() => navigate('/admin/dashboard')}>
            <span className='material-symbols-outlined'>arrow_back</span>
            Back to Dashboard
          </p>

          <p className='adminProfileSubText'>Manage your personal information and account details.</p>

          <div className='adminProfileTwoCol'>

            {/* Sidebar */}
            <div className='adminProfileSidebar'>
              <div className='adminProfileAvatarSection'>
                <div className='adminProfileAvatar'>A</div>
                <p className='adminProfileName'>Admin</p>
                <p className='adminProfileEmail'>Admin Email</p>
                <button className='adminProfileUploadBtn'>Upload Photo</button>
                <div className='adminProfileBadge'>Admin Portal</div>
              </div>

              <div className='adminProfileSideNav'>
                <div
                  className={`adminProfileSideNavItem ${activeSection === 'personal' ? 'activeAdminProfileNav' : ''}`}
                  onClick={() => setActiveSection('personal')}
                >
                  <span className='material-symbols-outlined'>person</span>
                  Personal Info
                </div>
              </div>
            </div>

            {/* Content */}
            <div className='adminProfileContent'>

              {activeSection === 'personal' && (
                <div className='adminProfileCard'>
                  <h5 className='adminProfileCardTitle'>Personal Information</h5>
                  <div className='adminProfileDivider'></div>

                  <div className='adminProfileFormRow'>
                    <div className='adminProfileFormGroup'>
                      <label>First Name</label>
                      <input type='text' placeholder='John' />
                    </div>
                    <div className='adminProfileFormGroup'>
                      <label>Last Name</label>
                      <input type='text' placeholder='Doe' />
                    </div>
                  </div>

                  <div className='adminProfileFormRow'>
                    <div className='adminProfileFormGroup'>
                      <label>Email Address</label>
                      <input type='email' placeholder='Your@email.com' />
                    </div>
                    <div className='adminProfileFormGroup'>
                      <label>Phone Number</label>
                      <input type='tel' placeholder='+234 801 234 5678' />
                    </div>
                  </div>

                  <div className='adminProfileFormRow'>
                    <div className='adminProfileFormGroup'>
                      <label>Age</label>
                      <input type='number' placeholder='Enter your age' />
                    </div>
                    <div className='adminProfileFormGroup'>
                      <label>Gender</label>
                      <select>
                        <option>Select gender</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <button className='adminProfileSaveBtn'>Save Changes</button>
                </div>
              )}

            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default AdminProfile