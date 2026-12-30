
import streamlit as st
from pathlib import Path

from authentication.auth import (
    login_user,
    signup_user,
    logout_user,
    send_password_reset
)


# --------------------------------------------------
# PAGE CONFIGURATION
# --------------------------------------------------

st.set_page_config(
    page_title="News Suraksha",
    page_icon="🛡️",
    layout="wide",
    initial_sidebar_state="collapsed"
)


# --------------------------------------------------
# LOAD GLOBAL CSS
# --------------------------------------------------

def load_css():
    css_path = Path(__file__).resolve().parent / "assets" / "style.css"

    if css_path.exists():
        with open(css_path, "r", encoding="utf-8") as file:
            st.markdown(
                f"<style>{file.read()}</style>",
                unsafe_allow_html=True
            )


load_css()


# --------------------------------------------------
# SESSION STATE
# --------------------------------------------------

if "user" not in st.session_state:
    st.session_state.user = None

if "access_token" not in st.session_state:
    st.session_state.access_token = None

if "refresh_token" not in st.session_state:
    st.session_state.refresh_token = None


# --------------------------------------------------
# AUTHENTICATION PAGE
# --------------------------------------------------

def authentication_page():

    st.title("🔐 Your News Suraksha Account")
    st.caption("Login or create an account to access your news analysis.")

    # Logged-in user view
    if st.session_state.user:

        user_email = st.session_state.user.email

        st.success("You are successfully logged in.")
        st.write(f"**Logged in as:** {user_email}")

        if st.button("Logout", type="primary"):

            try:
                logout_user(
                    st.session_state.access_token,
                    st.session_state.refresh_token
                )

                st.session_state.user = None
                st.session_state.access_token = None
                st.session_state.refresh_token = None

                st.success("You have been logged out.")
                st.rerun()

            except Exception as error:
                st.error(f"Logout failed: {error}")

        return

    # Login, Signup and Forgot Password
    login_tab, signup_tab, forgot_tab = st.tabs(
        ["Login", "Sign Up", "Forgot Password"]
    )

    # LOGIN
    with login_tab:

        st.subheader("Welcome Back")

        with st.form("login_form"):

            email = st.text_input("Email Address")
            password = st.text_input(
                "Password",
                type="password"
            )

            login_button = st.form_submit_button(
                "Login",
                type="primary",
                use_container_width=True
            )

        if login_button:

            if not email or not password:
                st.warning("Please enter both email and password.")

            else:
                try:
                    response = login_user(email, password)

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
                            "Login could not be completed. "
                            "Please check your email verification."
                        )

                except Exception as error:
                    st.error(f"Login failed: {error}")

    # SIGN UP
    with signup_tab:

        st.subheader("Create Your Account")

        with st.form("signup_form"):

            name = st.text_input("Full Name")
            email = st.text_input("Email Address", key="signup_email")
            password = st.text_input(
                "Password",
                type="password",
                key="signup_password"
            )
            confirm_password = st.text_input(
                "Confirm Password",
                type="password"
            )

            signup_button = st.form_submit_button(
                "Create Account",
                type="primary",
                use_container_width=True
            )

        if signup_button:

            if not name or not email or not password or not confirm_password:
                st.warning("Please fill in all the fields.")

            elif len(password) < 8:
                st.warning("Password must contain at least 8 characters.")

            elif password != confirm_password:
                st.error("Passwords do not match.")

            else:
                try:
                    response = signup_user(email, password)

                    if response.user:
                        st.success(
                            "Account created successfully! "
                            "Please verify your email if required, "
                            "then log in."
                        )
                    else:
                        st.error("Account creation could not be completed.")

                except Exception as error:
                    st.error(f"Sign up failed: {error}")

    # FORGOT PASSWORD
    with forgot_tab:

        st.subheader("Reset Your Password")
        st.write(
            "Enter your registered email address to receive "
            "a password reset link."
        )

        with st.form("forgot_password_form"):

            reset_email = st.text_input(
                "Registered Email Address"
            )

            reset_button = st.form_submit_button(
                "Send Reset Link",
                type="primary",
                use_container_width=True
            )

        if reset_button:

            if not reset_email:
                st.warning("Please enter your registered email.")

            else:
                try:
                    send_password_reset(reset_email)

                    st.success(
                        "If the email is registered, a password "
                        "reset link will be sent."
                    )

                except Exception as error:
                    st.error(f"Unable to send reset link: {error}")


# --------------------------------------------------
# MAIN NAVIGATION
# --------------------------------------------------

home_page = st.Page(
    "pages/1_Home.py",
    title="Home",
    icon="🏠",
    default=True
)

about_page = st.Page(
    "pages/2_About.py",
    title="About",
    icon="ℹ️"
)

detect_page = st.Page(
    "pages/3_Detect_News.py",
    title="Detect News",
    icon="🔍"
)

history_page = st.Page(
    "pages/4_Prediction_History.py",
    title="Prediction History",
    icon="📜"
)

analytics_page = st.Page(
    "pages/5_Analytics.py",
    title="Analytics",
    icon="📊"
)

account_page = st.Page(
    authentication_page,
    title="Account",
    icon="🔐"
)

navigation = st.navigation(
    {
        "Explore": [
            home_page,
            about_page,
            detect_page,
            history_page,
            analytics_page
        ],
        "Account": [account_page]
    },
    position="top"
)

navigation.run()