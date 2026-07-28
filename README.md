# INSTA-FEED

A professional-grade clone of Instagram's feed UI, built with React and Node.js. This project features a modern, responsive interface with realistic interactions and a robust backend for real-time data management.

## Features

- **UI Recreation**: Pixel-perfect clone of Instagram's feed layout.
- **Real-Time Backend**: Uses Node.js and Express for seamless data handling.
- **Image Upload**: Integrated with ImageKit for secure and scalable file storage.
- **Responsive Design**: Built with Tailwind CSS for a seamless experience across all devices.

## Tech Stack

### Frontend
- **Framework**: React 19
- **Styling**: Tailwind CSS
- **Routing**: React Router v7
- **State Management**: React Hooks

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (via Mongoose)
- **Storage**: ImageKit (for media storage)

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites
* [Node.js](https://nodejs.org/) (v14 or higher recommended)
* [MongoDB](https://www.mongodb.com/try/download/community) (or access to MongoDB Atlas)
* An [ImageKit](https://imagekit.io/) account (for media storage)

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    cd insta-feed
    ```

2.  **Backend Setup**:
    ```bash
    cd Backend
    npm install
    ```
    - Create a `.env` file in the `Backend` directory and add your credentials:
      ```env
      MONGO_URI="your-mongodb-connection-string"
      IMAGEKIT_PRIVATE_KEY="your-imagekit-private-key"
      IMAGEKIT_PUBLIC_KEY="your-imagekit-public-key"
      ```

3.  **Frontend Setup**:
    ```bash
    cd frontend/insta-feed
    npm install
    ```

## Usage

### Running the Server

Start the backend server:
```bash
cd Backend
npm run dev
```
The server will start on `http://localhost:8000`.

### Running the App

Start the frontend development server:
```bash
cd frontend/insta-feed
npm run dev
```
The application will be available at `http://localhost:5173`.

## Contact


