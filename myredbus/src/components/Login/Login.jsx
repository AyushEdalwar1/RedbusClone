import styles from "./Login.module.css";
import { FcGoogle } from "react-icons/fc";
import { IoMdClose } from "react-icons/io";
import { IoMdArrowDropdown } from "react-icons/io";

function Login() {
        
    return (
        <>
            <div
                role="dialog"
                aria-modal="true"
                aria-label="Login to get exciting offers"
                className={styles.loginModal}
            >
                <div className={styles.loginHeader}>
                    <div className={styles.loginHeaderSlot}>
                        <div className={styles.loginHeaderTextWrapper}>
                            <h2
                                className={styles.loginTitle}
                                aria-label="Login to get exciting offers"
                            >
                                Login to get exciting offers
                            </h2>
                        </div>
                    </div>

                    <div className={styles.loginActionWrapper}>
                        <button
                            className={styles.loginCloseButton}
                            aria-label="Close"
                            type="button"
                        >
                            <IoMdClose />
                        </button>
                    </div>
                </div>

                <div className={styles.loginBody}>
                    <div className={styles.loginMainContainer}>

                        <div className={styles.loginSectionTitle}>
                            <div>
                                <h4 className={styles.loginQuestion}>
                                    What's your mobile number?
                                </h4>
                            </div>
                        </div>

                        <div className={styles.otpSection}>
                            <div>
                                <div className={styles.phoneInputWrapper}>

                                    <div className={styles.countryCodeContainer}>
                                        <div className={styles.countryCodeBox}>
                                            <label className={styles.inputLabel}>
                                                Country Code
                                            </label>

                                            <div className={styles.countryCodeContent}>
                                                <div className={styles.countryCode}>
                                                    +91 (IND)
                                                </div>

                                                <div className={styles.dropdownIcon}>
                                                    <IoMdArrowDropdown/>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className={styles.mobileInputContainer}>
                                        <div className={styles.mobileInputBox}>
                                            <label className={styles.inputLabel}>
                                                Mobile number
                                            </label>

                                            <input
                                                type="tel"
                                                className={styles.mobileInput}
                                                inputMode="numeric"
                                                autoComplete="tel"
                                                autoCorrect="off"
                                                autoCapitalize="off"
                                                minLength="10"
                                                maxLength="10"
                                            />
                                        </div>
                                    </div>

                                </div>

                                <p className={styles.supportingText}>
                                    Passkey not available. Please login with your number.
                                </p>
                            </div>
                        </div>


                        <div className={styles.otpButtonSection}>

                            <div className={styles.continueButtonWrapper}>
                                <button
                                    type="button"
                                    className={styles.continueButton}
                                    disabled
                                    aria-label="Continue"
                                >
                                    Continue
                                </button>

                                <button
                                    type="button"
                                    className={styles.disabledActionLayer}
                                    aria-label="Continue"
                                />
                            </div>

                            <div className={styles.separator}>
                                <span>or</span>

                                <div className={styles.googleSigninWrapper}>
                                    <div
                                        id="googleCustomBtn"
                                        className={styles.googleSigninButton}
                                    >
                                       <div>Sign In With Google </div><FcGoogle /> 
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                    <div className={styles.termsAndConditions}>
                        <div>
                            By logging in, I agree
                        </div>

                        <div>
                            <span>
                                <a
                                    href="https://www.redbus.in/info/termscondition"
                                    className={styles.termsLink}
                                >
                                    Terms & Conditions
                                </a>

                                <span> & </span>
                            </span>

                            <span>
                                <a
                                    href="https://www.redbus.in/info/privacypolicy"
                                    className={styles.termsLink}
                                >
                                    Privacy Policy
                                </a>
                            </span>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}

export default Login;