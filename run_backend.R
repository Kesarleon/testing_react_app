# run_backend.R
# Script to run the Plumber API

# Load the Plumber API
library(plumber)
pr <- plumb("api.R")

# Run the API
pr$run(port = 8000, host = "0.0.0.0")