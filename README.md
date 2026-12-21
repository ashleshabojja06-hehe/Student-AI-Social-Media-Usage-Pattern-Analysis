# Student-AI-Social-Media-Usage-Pattern-Analysis
A machine learning project that analyzes student AI tool and social media usage patterns using K-Means clustering, Python, Pandas, Scikit-learn and Streamlit.
# Student AI & Social Media Usage Pattern Analysis

## Overview

This project uses Machine Learning to analyze student usage patterns involving Artificial Intelligence tools and social media platforms.

The project applies K-Means Clustering, an unsupervised machine learning algorithm, to group student records based on their daily AI tool usage and social media usage.

An interactive dashboard is developed using Streamlit to visualize and explore the results.

## Objectives

- Analyze daily AI tool usage among students.
- Explore social media usage patterns.
- Apply unsupervised machine learning.
- Identify groups with similar usage patterns.
- Visualize clustering results through an interactive dashboard.

## Technologies Used

- Python
- Pandas
- NumPy
- Matplotlib
- Seaborn
- Scikit-learn
- Streamlit
- Jupyter Notebook

## Machine Learning Algorithm

### K-Means Clustering

K-Means is an unsupervised machine learning algorithm that groups data points into K clusters based on similarity.

The project uses StandardScaler to standardize the input features before applying clustering.

### Features Used

- Daily_Social_Media_Hours
- Daily_AI_Tool_Usage_Hours

## Project Workflow

1. Dataset collection
2. Data loading
3. Data preprocessing
4. Feature selection
5. Feature standardization
6. K-Means model training
7. Cluster evaluation
8. Data visualization
9. Results analysis

## Project Structure

```text
student-ai-social-media-analysis/
├── app.py
├── main.py
├── requirements.txt
├── README.md
├── .gitignore
├── LICENSE
├── data/
├── notebooks/
├── src/
├── screenshots/
└── results/
```

## Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
cd student-ai-social-media-analysis
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate it on Windows:

```bash
.venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

## Run the Application

```bash
streamlit run app.py
```

Upload the dataset CSV using the application sidebar.

## Run the Python Analysis

```bash
python main.py
```

Enter the path to your CSV dataset when prompted.

## Model Evaluation

The project uses the Silhouette Score to evaluate how well-separated the clusters are.

## Expected Outcomes

- Identification of student usage groups.
- Comparison of AI and social media usage.
- Visualization of student usage patterns.
- Downloadable clustered dataset.

## Future Enhancements

- Add Elbow Method visualization.
- Compare different clustering algorithms.
- Add more interactive dashboard features.
- Include additional usage-related features.
- Improve visualization and reporting.

## Disclaimer

This project is intended for educational and exploratory data analysis purposes. Clusters do not establish cause and effect or represent judgments about individual students.

## Author

Your Name

Computer Science Engineering Student

GitHub: YOUR_GITHUB_PROFILE_URL

## Acknowledgements

Dataset source: Kaggle.

Libraries: Pandas, NumPy, Scikit-learn, Matplotlib and Streamlit.
