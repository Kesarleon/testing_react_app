# Web App with R/Plumber Backend and Next.js Frontend

This project is a web application that uses an R/Plumber backend to serve data and a Next.js frontend to display it.

## Prerequisites

Before you begin, ensure you have the following installed:

- **R**: You can download it from the [Comprehensive R Archive Network (CRAN)](https://cran.r-project.org/).
- **Node.js and npm**: You can download them from the [official Node.js website](https://nodejs.org/).

### R Packages

You will need to install the following R packages. You can do this by running the following commands in your R console:

```R
install.packages("plumber")
install.packages("jsonlite")
install.packages("geojsonsf")
install.packages("sf")
```

## Backend

The backend is a Plumber API written in R.

To run the backend, execute the following command in your terminal from the root of the project:

```bash
Rscript run_backend.R
```

The API will start on `http://localhost:8000`.

## Frontend

The frontend is a Next.js application.

To run the frontend, first navigate to the `frontend` directory and install the dependencies:

```bash
cd frontend
npm install
```

Then, start the development server:

```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`.

## Usage

Once both the backend and frontend are running, you can access the web application by opening your browser and navigating to:

[http://localhost:3000](http://localhost:3000)
