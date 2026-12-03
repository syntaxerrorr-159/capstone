
# TradeBridge

A B2B Wholesale Marketplace & Automated Document Verification System built with Flask.

## Getting Started

First, set up your Python virtual environment and install the required dependencies:

```bash
python -m venv venv
# Windows: venv\Scripts\activate
# macOS/Linux: source venv/bin/activate

pip install -r requirements.txt

```

Next, configure your environment variables by copying the example file:

```bash
# Windows: copy .env.example .env
# macOS/Linux: cp .env.example .env

```

### Prerequisites

Ensure **Tesseract OCR** is installed on your system:

* **Windows:** Install from [UB-Mannheim Tesseract Wiki](https://www.google.com/search?q=https://github.com/UB-Mannheim/tesseract/wiki) and set `TESSERACT_CMD` in your `.env` file.
* **Ubuntu/Debian:** `sudo apt install tesseract-ocr`
* **macOS:** `brew install tesseract`

## Running the Application

Initialize the database, generate sample compliance documents, and seed demo data:

```bash
python scripts/make_samples.py
flask --app run seed

```

Then, run the development server:

```bash
flask --app run run

```

Open [http://127.0.0.1:5000](https://www.google.com/search?q=http://127.0.0.1:5000) with your browser to explore the marketplace and automated verification engine.

## Demo Accounts (Password: `Password@123`)

* **Admin:** `admin@demo.in`
* **Wholesaler:** `wholesaler@demo.in`
* **Dealer:** `dealer@demo.in`
* **Pending Dealer:** `pending@demo.in`
