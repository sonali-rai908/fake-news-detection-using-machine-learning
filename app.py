
import streamlit as st

from authentication.auth import (
    signup_user,
    login_user,
    logout_user,
    send_password_reset
)


# --------------------------------------------------
# PAGE CONFIGURATION
# --------------------------------------------------

st.set_page_config(
    page_title="Fake News Detection",
    page_icon="📰",
    layout="centered"
)


# --------------------------------------------------
# SESSION STATE INITIALIZATION
# --------------------------------------------------

if "user" not in st.session_state:
    st.session_state.user = None

if "access_token" not in st.session_state:
    st.session_state.access_token = None

if "refresh_token" not in st.session_state:
    st.session_state.refresh_token = None


# --------------------------------------------------
# APPLICATION HEADER
# --------------------------------------------------

st.title("📰 Fake News Detection System")
st.write("AI-powered Fake and Real News Classification")

st.divider()


# --------------------------------------------------
# LOGGED-IN USER DASHBOARD
# --------------------------------------------------

if (
    st.session_state.user
    and st.session_state.access_token
    and st.session_state.refresh_token
):

    st.success("You are logged in successfully!")

    st.subheader("Welcome to your Dashboard")

    st.write(
        "Email:",
        st.session_state.user.email
    )

    st.info(
        "Your authentication session is active."
    )

    if st.button("Logout", use_container_width=True):

        try:
            logout_user(
                st.session_state.access_token,
                st.session_state.refresh_token
            )

            st.session_state.user = None
            st.session_state.access_token = None
            st.session_state.refresh_token = None

            st.success("Logged out successfully!")
            st.rerun()

        except Exception as e:

            print(
                "LOGOUT ERROR:",
                type(e).__name__,
                str(e)
            )

            st.error(
                "Logout failed. Please try again."
            )


# --------------------------------------------------
# AUTHENTICATION INTERFACE
# --------------------------------------------------

else:

    login_tab, signup_tab, forgot_tab = st.tabs(
        ["Login", "Sign Up", "Forgot Password"]
    )


    # --------------------------------------------------
    # LOGIN
    # --------------------------------------------------

    with login_tab:

        st.subheader("Login to Your Account")

        login_email = st.text_input(
            "Email Address",
            key="login_email"
        )

        login_password = st.text_input(
            "Password",
            type="password",
            key="login_password"
        )

        if st.button(
            "Login",
            use_container_width=True
        ):

            if not login_email or not login_password:

                st.warning(
                    "Please enter email and password."
                )

            else:

                try:

                    response = login_user(
                        login_email.strip(),
                        login_password
                    )

                    if response.user and response.session:

                        st.session_state.user = response.user

                        st.session_state.access_token = (
                            response.session.access_token
                        )

                        st.session_state.refresh_token = (
                            response.session.refresh_token
                        )

                        st.success("Login successful!")

                        st.rerun()

                    else:

                        st.error(
                            "Login failed. No active session received."
                        )

                except Exception as e:

                    print(
                        "LOGIN ERROR:",
                        type(e).__name__,
                        str(e)
                    )

                    st.error(
                        "Login failed. Check your credentials "
                        "or email verification status."
                    )


    # --------------------------------------------------
    # SIGNUP
    # --------------------------------------------------

    with signup_tab:

        st.subheader("Create a New Account")

        signup_email = st.text_input(
            "Email Address",
            key="signup_email"
        )

        signup_password = st.text_input(
            "Password",
            type="password",
            key="signup_password"
        )

        confirm_password = st.text_input(
            "Confirm Password",
            type="password",
            key="confirm_password"
        )

        if st.button(
            "Create Account",
            use_container_width=True
        ):

            if not signup_email or not signup_password:

                st.warning(
                    "Please fill in all fields."
                )

            elif signup_password != confirm_password:

                st.error("Passwords do not match.")

            elif len(signup_password) < 8:

                st.warning(
                    "Password must contain at least 8 characters."
                )

            else:

                try:

                    response = signup_user(
                        signup_email.strip(),
                        signup_password
                    )

                    if response.session:

                        st.success(
                            "Account created successfully! "
                            "You can now log in."
                        )

                    else:

                        st.success(
                            "Signup request successful! "
                            "Please verify your email before logging in."
                        )

                except Exception as e:

                    print(
                        "SIGNUP ERROR:",
                        type(e).__name__,
                        str(e)
                    )

                    st.error(
                        "Unable to create account. "
                        "Please check your details and try again."
                    )


    # --------------------------------------------------
    # FORGOT PASSWORD
    # --------------------------------------------------

    with forgot_tab:

        st.subheader("Reset Your Password")

        reset_email = st.text_input(
            "Registered Email Address",
            key="reset_email"
        )

        if st.button(
            "Send Reset Link",
            use_container_width=True
        ):

            if not reset_email:

                st.warning(
                    "Please enter your registered email."
                )

            else:

                try:

                    send_password_reset(
                        reset_email.strip()
                    )

                    st.success(
                        "If the account exists, a password reset "
                        "email will be sent."
                    )

                except Exception as e:

                    print(
                        "PASSWORD RESET ERROR:",
                        type(e).__name__,
                        str(e)
                    )

                    st.error(
                        "Unable to process the reset request."
                    )
