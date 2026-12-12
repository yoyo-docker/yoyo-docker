<<<<<<< HEAD
# AI Assistant Web App

A minimal, responsive AI chat website built with Flask and Google's Gemini **Interactions API**.

## Features

- Clean white-themed responsive interface
- Gemini Interactions API text generation
- Multi-turn conversation continuity using `previous_interaction_id`
- Suggested prompt starters
- API key stays on the server in `.env`
- Basic input validation and friendly error messages

## Tech Stack

- Python, Flask
- Google GenAI SDK (`google-genai`)
- HTML, CSS, JavaScript

## Run locally (Windows PowerShell)

1. Install Python 3.10 or newer.
2. Open this project folder in VS Code.
3. Create a virtual environment:

   ```powershell
   python -m venv venv
   .\venv\Scripts\Activate.ps1
   ```

4. Install the packages:

   ```powershell
   python -m pip install -U -r requirements.txt
   ```

5. Create a new file named .env in the root directory of the project.:

   ```env
   GEMINI_API_KEY=your_actual_api_key
   GEMINI_MODEL=gemini-3.8-flash
   ```
6. Documentation

For more information about the Gemini API, check out the official documentation:

- [Gemini API – Get Started](https://aistudio.google.com/docs/get-started)


7. Run the app:

   ```powershell
   python app.py
   ```

8. Open <http://127.0.0.1:5000> in your browser.

## API reference

This project uses Google's Gemini Interactions API pattern:
`client.interactions.create(model=..., input=..., previous_interaction_id=...)`.

Official guide: <https://aistudio.google.com/docs/get-started>

## GitHub safety

- Do not upload `.env` or disclose your API key.
- `.env.example` is a placeholder template, not a real key.
- Review files before pushing to GitHub.

## License

MIT
=======
 Nattapong 

I'm a Computer Engineering student interested in data management and data analytics.

 💻 Languages & Tools

<p align="left">
  <img src="https://skillicons.dev/icons?i=python,cpp,kotlin,mysql,git,github,vscode" />
</p>
 🌱 Interests

- Data Management
- Data Analytics
- Data Science
- Data Visualization

 🚀 Projects

- AI Assistant Web App
- Data Quality Analyzer
- Neural Network Experiments

---

<p align="center">   \<i>Learning, organizing, and growing through every project.\</i> \</p>
>>>>>>> 01bc8db50165c5f23737e59c118645dcdfa69c15
