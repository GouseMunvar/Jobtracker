'use client'
import { FaBriefcase } from 'react-icons/fa6'
import { useRouter } from 'next/navigation'
import styles from './forgotpassword.module.css'

const Page = () => {
    const router=useRouter()
    return (
        <div className={styles.Signup}>
            <div className={styles.firstcontent}>
             
                <div className={styles.icon}>
                      <div className={styles.logo}><FaBriefcase /> </div>
                      <p id={styles.title}>Job Tracker</p>

                </div>
                <div className={styles.switchButton}>
                    <button  onClick={()=>router.push('/signin')} className={styles.smallButton}>Signin</button>
                    <button className={styles.smallButton}>Create account</button>
                </div>
               
            </div>

            <div className={styles.secondcontent}>
                <p>Please enter your email address</p>
                <p>to reset your password</p>
                <form className={styles.form}>
                   

                    <div className={styles.Input}>
                         <div id="Email address" className='Name'>
                          <label className={styles.label} htmlFor="">Email address</label>
                        <div className="input-group mb-1">
                            <input type="text" className="form-control" placeholder="Email address" aria-label="Username" aria-describedby="basic-addon1" />
                        </div>
                      </div>

                    </div>

                      <div className={styles.Input}>
                         <div id="Password" className='Name'>
                          <label className={styles.label} htmlFor="">Confirm Email </label>
                        <div className="input-group mb-1">
                            <input type="text" className="form-control" placeholder="Confirm Email" aria-label="Username" aria-describedby="basic-addon1" />
                        </div>
                      </div>

                    </div>

                    <button className={styles.createAccount}>Get Password Reset Link</button>
                    


                    

                </form>
            </div>

         

        </div>
    )
}

export default Page
