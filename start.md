# Getting Started

Follow these steps to run the Forgeline project on your local machine after cloning it from GitHub.

## Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine (version 18 or higher is recommended).

## Installation & Setup

1. **Clone the repository**
   Open your terminal and run the following command to clone the project:
   ```bash
   git clone <your-repository-url>
   ```

2. **Navigate to the project directory**
   ```bash
   cd <project-folder-name>
   ```

3. **Install dependencies**
   Run the following command to install all the required packages:
   ```bash
   npm install
   ```

4. **Start the development server**
   Once the installation is complete, start the app locally:
   ```bash
   npm run dev
   ```

5. **Open the app in your browser**
   The application will be running at [http://localhost:3000](http://localhost:3000).

## Building for Production

To build the application for production, run:
```bash
npm run build
```
This will generate a `dist/` folder containing the optimized static files.
