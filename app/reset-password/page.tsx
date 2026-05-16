'use client'
import styles from '../signin/signin.module.css'
import { FaBriefcase } from 'react-icons/fa6'
import { useRouter } from 'next/navigation'

const Page = () => {
    const router=useRouter()
    return (
        <div className={styles.Signup}>
            

            <div className={styles.firstcontent}>

                <div className={styles.icon}>
                    <div className={styles.logo}>
                        <FaBriefcase />
                    </div>

                    <p className={styles.title}>Job Tracker</p>
                </div>

                <div className={styles.switchButton}>
                    <button  className={styles.smallButton}>Signin</button>
                    <button onClick={()=>router.push('/signup')} className={styles.smallButton}>Create account</button>
                </div>

            </div>

            <div className={styles.secondcontent}>

                <p>Please Enter New Password</p>
             

                <form className={styles.form}>

                    <div className={styles.Input}>
                        <div className={styles.Name}>

                            <label className={styles.label}>
                               New Password
                            </label>

                            <div className="input-group mb-1">
                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="New Password"
                                />
                            </div>

                        </div>
                    </div>

                    <div className={styles.Input}>
                        <div className={styles.Name}>

                            <label className={styles.label}>
                                Confirm New Password
                            </label>

                            <div className="input-group mb-1">
                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Confirm New Password"
                                />
                            </div>

                         

                        </div>
                    </div>

                    <button className={styles.createAccount}>
                        Submit
                    </button>

                </form>

            </div>

          

        </div>
    )
}

export default Page