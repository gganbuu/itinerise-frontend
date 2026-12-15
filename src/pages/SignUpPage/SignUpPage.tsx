import React from 'react'
import styles from './SignUpPage.module.css'
import NavBar from '../../components/NavBar/NavBar'
import { Logo } from '../../components/Logo/Logo'
import GmailIcon from '../../assets/Gmail.svg'
import InstagramIcon from '../../assets/Instagram.svg'

import { Calendar } from 'lucide-react'
import { UsersCollaboration } from 'lucide-react'
import { HandCoins } from 'lucide-react'

import { Link } from 'react-router'
import FooterBar from '../../components/FooterBar/FooterBar'
import TextInput from '../../components/A_Inputs/TextInput/TextInput'
import PasswordInput from '../../components/A_Inputs/PasswordInput/PasswordInput'
import EmailInput from '../../components/A_Inputs/EmailInput/EmailInput'
import PageButton from '../../components/A_Buttons/PageButton/PageButton'

const SignUpPage = () => {
  return (
    <div className={styles.signInContainer}>
      <NavBar>
          <Link className={styles.logoLink} to="/"><Logo/></Link>
      </NavBar>
      <main className={styles.signInMain}>
        <div className={styles.signInAside}>
          <div className={styles.descriptionContainer}>
            <h1>Itinerise</h1>
            <p>
              A holiday planner for budget and group travellers who are also sick of using Google sheets
              and Trip.com to plan their dream itinerary
            </p>
            <br />
            <div>
              <Calendar/>
              <p> Export to iCal </p>
            </div>
            <div>
              <UsersCollaboration/>
              <p> Real-Time Collaboration</p>
            </div>

            <div>
              <HandCoins/>
              <p> Budget Planning and Estimation</p>
            </div>
          </div>
        </div> 

        <div className={styles.signInAside}>
          <div className={styles.signInForm}>
            <h2>Sign Up</h2>
            <label htmlFor="email">Email
              <EmailInput id='email' name='email' placeholder='Email'/>
            </label>
            <label htmlFor="firstName">First Name
              <TextInput id='firstName' name='firstName' placeholder='First name'/>
            </label>
            <label htmlFor="lastName">Last Name
              <TextInput id='lastName' name='lastName' placeholder='Last name'/>
            </label>
            <label htmlFor="password">Password
              <PasswordInput id='password' name='Password' placeholder='Password'/>
            </label>
            <label htmlFor="confirmPassword">Confirm Password
              <PasswordInput id='confirmPassword' name='confirmPassword' placeholder='Confirm Password'/>
            </label>
              <PageButton name="Sign up" className={styles.signInButton}/>

              <p className={styles.subtitle}>
                Already have an account? 
                <Link to="/signin">Sign In</Link>
              </p>
            
            <div className={styles.orContinueWithBox}>
              <hr/>
              <p>or continue with</p>
              <hr/>
            </div>

            <div className={styles.SSOContainer}>
              <img src={GmailIcon} className={styles.gmailButton}/>
              <img src={InstagramIcon} className={styles.gmailButton}/>
            </div>
          </div>
        </div>
      </main>
      <FooterBar/>
    </div>
  )
}

export default SignUpPage