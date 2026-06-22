# High School Prep App

An **AI-Assisted Personalised Learning Platform** built for high school students (Classes 8–10) following the NCERT syllabus. The platform provides chapter summaries, an AI chatbot, auto-generated assessments, and OCR-based answer evaluation.

---

## Features

| Feature | Description |
|---|---|
| **Summarize & Chat** | Generate AI-powered chapter summaries and ask follow-up questions via a chatbot |
| **Assessment Generation** | Auto-generate MCQs, fill-in-the-blanks, and short-answer question papers |
| **Assessment Evaluation** | Upload handwritten answer sheets (images) for AI-powered OCR evaluation and feedback |
| **PDF Export** | Download question papers and answer keys as formatted PDFs |

## Tech Stack

- **Backend** — Python, Flask
- **AI / LLM** — OpenAI GPT-4o-mini (NCERT fine-tuned)
- **OCR** — Tesseract (via `pytesseract`)
- **PDF Generation** — `fpdf2`
- **Frontend** — HTML5, CSS3, Vanilla JavaScript (no frameworks)

## Prerequisites

- Python 3.10+
- Tesseract OCR installed on your system
  - macOS: `brew install tesseract`
  - Ubuntu: `sudo apt install tesseract-ocr`
- An OpenAI API key

## Installation

```bash
# 1. Clone the repository
git clone https://github.com/Vijaymax55/High-School-Prep-App.git
cd High-School-Prep-App

# 2. Create and activate a virtual environment
python -m venv venv
source venv/bin/activate      # macOS/Linux
venv\Scripts\activate         # Windows

# 3. Install dependencies
pip install -r requirements.txt

# 4. Configure environment variables
cp .env.example .env
# Edit .env and add your OPENAI_API_KEY

# 5. Run the app
python app.py
```

Then open your browser at `http://127.0.0.1:5000`.

## Project Structure

```
.
├── app.py                      # Flask app entry point
├── api_routes.py               # Summary & chatbot API endpoints
├── api_assessment_routes.py    # Assessment generation & PDF download endpoints
├── api_evaluation_routes.py    # OCR-based answer evaluation endpoints
├── fine_tuning_data.jsonl      # NCERT training data used as context
├── requirements.txt
├── .env.example
├── answerkey/                  # Auto-generated question & answer JSON files
├── learning_materials/         # NCERT PDF chapters (Class 8, 9, 10)
├── static/
│   ├── css/style.css
│   ├── js/script.js
│   └── images/
└── templates/
    ├── base.html
    ├── index.html
    ├── summary.html
    ├── assessments.html
    ├── evaluate.html
    └── about.html
```

## How to Use

### Generate a Summary
1. Navigate to **Summarize & Chat**
2. Select Class → Subject → Chapter → Topic (or enter a custom topic)
3. Click **Generate Summary**
4. Use the chatbot to ask follow-up questions

### Create an Assessment
1. Navigate to **Assessment Generation**
2. Select Class → Subject → Chapter → Topic
3. Click **Generate Assessment**
4. Download the Question Paper PDF (answers excluded) or the Answer Key PDF

### Evaluate an Answer Sheet
1. Navigate to **Assessment Evaluation**
2. Enter the Paper ID from a previously generated assessment
3. Upload 3 images of the handwritten answer sheet
4. Click **Submit for Evaluation** to receive a detailed report

## Author

**Vijay Prakash**
- B.Tech Educational Technology, CSE — IIT Bombay
- Data & Tech Manager, Department of School Education (The Education Alliance)
- AI Engineer, BlueSim Tech (Singapore)

Built as part of an assignment for **Pratham International**.

## License

This project is for educational and research purposes.
