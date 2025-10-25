import styles from './Footer.module.css'
function Footer(){
    return(
        <>
        <div className={styles.container}>
            <div className={styles.footer}>
                    <h1>Join Echio for free</h1>
                    <button>Sign Up Now</button>
                
            </div>
        </div>
        </>
    );
}
export default Footer