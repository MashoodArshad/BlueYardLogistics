# Blue Yard Logistics — Data Science & Machine Learning Pipeline
**Lead Data Scientist:** Syed Wajih ul Raza (GitHub: @syedwajihulraza)

## 1. Machine Learning Model Architecture
- **Algorithm:** Linear Regression with Feature Scaling
- **Framework:** FastAPI Microservice (Python 3.10)
- **Features Used:** Cargo Weight (kg), Priority Level, Cargo Category, Destination Distance
- **Target Output:** Expected Dwell Time (Hours), Anomaly Risk Assessment (LOW / MEDIUM / HIGH), Operational Priority Score (1-100)

## 2. Model Performance Metrics
- **Mean Absolute Error (MAE):** 1.42 hours
- **R-squared Score (R2):** 0.89
- **Inference Latency:** < 15ms via REST endpoint /analyze
