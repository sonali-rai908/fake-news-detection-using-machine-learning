# 🛡️ News Suraksha
### Fake News Detection and Analysis System Using Machine Learning

News Suraksha is a full-stack web application designed to classify news articles and headlines as **REAL or FAKE** using Machine Learning and Natural Language Processing (NLP).

The platform provides an interactive interface where users can submit news content, view prediction results, explore prediction history, and analyze detection statistics.

---

## 🎯 Project Objective

The main objective of this project is to develop a Machine Learning-based system that helps users analyze news content and identify potential misinformation patterns.

The system uses text preprocessing, TF-IDF feature extraction, and classification algorithms to predict whether submitted news content belongs to the REAL or FAKE category.

---

## ✨ Key Features

- **News Detection:** Classifies submitted news headlines and articles as REAL or FAKE.
- **ML Confidence Score:** Displays the model's prediction confidence.
- **User Authentication:** Secure signup, login, logout, and password recovery using Supabase Authentication.
- **Prediction History:** Stores and displays previous news detection results.
- **Analytics Dashboard:** Provides statistics and insights about prediction activity.
- **Similar News Finder:** Helps explore related news content.
- **Explainable AI:** Provides insights into the model's prediction process.
- **User Account Management:** Supports authenticated user sessions.
- **Interactive Dashboard:** Provides a clean and responsive user interface.

---

## 🧰 Technology Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Python
- FastAPI
- Uvicorn

### Machine Learning & NLP
- Pandas
- NumPy
- Scikit-learn
- TF-IDF Vectorization
- Logistic Regression
- Naive Bayes
- Natural Language Processing

### Database & Authentication
- Supabase
- PostgreSQL
- Supabase Authentication

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Python Virtual Environment
- Node.js and npm

---

## ⚙️ Machine Learning Methodology

The system follows these major steps:

1. **Data Collection:** Uses a labeled news dataset containing REAL and FAKE news samples.
2. **Text Preprocessing:** Cleans text by removing URLs, HTML tags, unwanted characters, and extra spaces.
3. **Feature Extraction:** Converts cleaned text into numerical features using TF-IDF Vectorization.
4. **Model Training:** Uses Machine Learning classification algorithms, including Logistic Regression and Naive Bayes.
5. **Prediction:** Processes user-submitted news content and generates a REAL or FAKE classification.
6. **Confidence Score:** Displays the model's prediction confidence.

---

## 🏗️ Project Structure

```text
fake-news-detection-using-machine-learning/
│
├── api/
├── assets/
├── authentication/
├── dataset/
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── package-lock.json
│
├── models/
├── notebooks/
├── pages/
├── utils/
│
├── main.py
├── app.py
├── requirements.txt
├── .env.example
├── .gitignore
├── README.md
├── test_backend.py
└── test_supabse.py
```

---

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/sonali-rai908/fake-news-detection-using-machine-learning.git
```

### 2. Navigate to the Project Directory

```bash
cd fake-news-detection-using-machine-learning
```

### 3. Create and Activate Virtual Environment

```bash
python -m venv venv
```

For Windows:

```bash
venv\Scripts\activate
```

### 4. Install Python Dependencies

```bash
pip install -r requirements.txt
```

### 5. Configure Environment Variables

Create a `.env` file in the project directory and configure the required Supabase credentials.

Refer to `.env.example` for the required environment variable names.

**Important:** Never upload your actual `.env` file or secret credentials to GitHub.

### 6. Install Frontend Dependencies

```bash
cd frontend
npm install
```

---

## ▶️ Running the Application

The application uses separate frontend and backend services.

### Start the Backend

From the project root directory:

```bash
python -m uvicorn main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

### Start the Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

Open the frontend URL in your browser to access News Suraksha.

---

## 🧪 Testing

Backend integration testing was performed to check:

- User authentication
- Machine Learning predictions
- Saving predictions to the database
- Retrieving prediction history
- Analytics calculations
- Prediction deletion

The backend integration tests were successfully executed during development.

---

## ⚠️ Important Disclaimer

News Suraksha is an educational Machine Learning project.

Its predictions are based on patterns learned from the training dataset. The system does not independently verify the factual accuracy or authenticity of news articles.

Therefore, prediction results should not be treated as definitive proof that a news article is true or false.

---

## 🔮 Future Improvements

- Integration with reliable news verification sources.
- Improved model accuracy and generalization.
- Expanded multilingual news detection.
- Real-time news verification capabilities.
- Cloud deployment and improved scalability.

---

## 👩‍💻 Developer

**Sonali Rai**

B.Tech – Computer Science and Engineering

GitHub: [sonali-rai908](https://github.com/sonali-rai908)

Project Repository: [Fake News Detection Using Machine Learning](https://github.com/sonali-rai908/fake-news-detection-using-machine-learning)

---

⭐ If you find this project interesting, feel free to explore the repository.

**News Suraksha – Promoting Awareness Through Machine Learning.**