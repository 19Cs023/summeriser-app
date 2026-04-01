
# AI Summariser Application

A full-stack web application built with the MERN stack that leverages AI to generate concise summaries from text and documents.

## Features

- **AI-Powered Summarization**: Generate summaries using advanced language models
- **User-Friendly Interface**: Clean and intuitive React frontend
- **RESTful API**: Express backend for seamless data processing
- **Database Storage**: MongoDB for storing documents and summaries
- **Authentication**: Secure user login and session management

## Tech Stack

- **Frontend**: React.js
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Additional**: Axios, JWT, AI/ML APIs

## Installation

```bash
# Clone the repository
git clone <repository-url>

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

## Usage

```bash
# Start backend server
npm run dev

# Start frontend development server
cd frontend
npm start
```

## API Endpoints

- `POST /api/summarise` - Generate summary from text
- `GET /api/summaries` - Retrieve user summaries
- `DELETE /api/summaries/:id` - Delete a summary

## Contributing

Pull requests are welcome. Please follow the code style guidelines.

## License

MIT License
