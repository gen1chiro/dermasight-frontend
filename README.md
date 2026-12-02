# Dermasight Frontend

Dermasight is an undergraduate thesis project that uses computer vision to analyze photos of skin lesions. This repository contains the web interface for uploading a photo, checking image quality, and reviewing analysis results. Image assessment and analysis require a running Dermasight backend.

## Features

- Upload a skin lesion photo and get image quality feedback before analysis.
- Review the predicted lesion class, confidence score, and segmentation overlay.
- Read an AI-generated description and ask follow-up questions about the result.
- Preview the analysis report and print it or save it as a PDF.
- View model evaluation metrics in the performance section of the homepage.

## Run locally

Start the API using the [Dermasight backend setup guide](https://github.com/ChocoCodes/dermasight-backend#run-locally).

1. Install Node.js 24.16.0 (see `.nvmrc`) and pnpm 11.5.2.
2. From the frontend repository folder, install dependencies.

   ```sh
   pnpm install
   ```

3. Create a `.env.local` file in the repository folder.

   ```dotenv
   BACKEND_API_URL=http://localhost:8080
   BACKEND_API_KEY=replace-with-your-backend-api-key
   ```

   Use the base URL of your running Dermasight backend. Port 8080 is the backend Docker default. Set `BACKEND_API_KEY` to the same value configured on the backend and keep it in `.env.local`.

4. Start the frontend.

   ```sh
   pnpm dev
   ```

5. Open [Dermasight](http://localhost:3000) in your browser.

## Analyze an image

1. Open the [analysis page](http://localhost:3000/app).
2. Review the upload consent prompt and accept it to proceed. Select a skin lesion photo. For a thesis demonstration, use an approved sample image.
3. Wait for the image quality check. If the app asks you to retake or replace the photo, follow the feedback and upload another image.
4. Check the acknowledgment box and select **Analyze**.
5. Review the results. To process another photo, select **Analyze Another Image**.

Dermasight is a research prototype. Consult a qualified healthcare professional for diagnosis.

## Researcher credits

The following researchers developed the Dermasight frontend as part of their undergraduate thesis at the College of Computing Studies, University of St. La Salle – Bacolod.

- Jul Leo S. Javellana | Project Manager, Frontend Developer
- John Roland L. Octavio | Backend Developer, AI Developer
- Raean Chrissean R. Tamayo | AI Developer, Researcher
- Oscar Gabriel B. La-anan | Documentation, Researcher