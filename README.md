# Physical AI & Humanoid Robotics – AI-Native Book

This repository contains the source code and content for the "Physical AI & Humanoid Robotics – The Complete AI-Native Book with Embedded RAG Chatbot" project.

## One-Command Local Reproduction

To set up and run this project locally, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/[YourGitHubUsername]/physical-ai-humanoid-robotics-book.git
    cd physical-ai-humanoid-robotics-book
    ```

2.  **Install Docusaurus dependencies and start the development server:**
    ```bash
    cd book-site
    npm install
    npm start
    ```

    This will start the Docusaurus development server, and you can view the book site at `http://localhost:3000` (or another port if 3000 is in use).

    **Note:** The embedded RAG chatbot will require the backend to be running separately (see instructions below).

## RAG Chatbot Backend

To run the FastAPI RAG chatbot backend:

1.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```

2.  **Install Python dependencies:**
    ```bash
    pip install -r requirements.txt
    ```

3.  **Start the FastAPI server:**
    ```bash
    uvicorn main:app --reload
    ```

    The backend will be accessible at `http://127.0.0.1:8000`.

## Building for Production

To build the Docusaurus site for production:

```bash
cd book-site
npm run build
```

The built static files will be located in the `book-site/build` directory.
