# 💻 Laptop Borrow Request (Google Workspace + Google Sheets)

A lightweight web app built with **Google Apps Script**, **Google Sheets**, and **Google Workspace** to streamline laptop borrow requests.  

## ✨ Features
- Web-based form with Bootstrap 5 UI  
- Auto-filled user email via Google Workspace login  
- Dynamic dropdowns (Departments & Sites) from Google Sheets  
- Submits requests directly to a central Google Sheet  
- Sends formatted email notifications to Service Desk  

## 📂 Project Structure
- `Code.gs` – Backend logic (Apps Script)  
- `form.html` – User-facing form  
- `emailTemplate.html` – Email notification template  

## 🚀 Setup
1. Create a new Google Apps Script project.  
2. Add a Google Sheet with **Sheet1** (requests) and **LoV** (dropdown values).  
3. Replace placeholders in `Code.gs`:  
   - `YOUR_SPREADSHEET_ID_HERE`  
   - `YOUR_NOTIFICATION_EMAIL@domain.com`  
4. Deploy as a **Web App** in Apps Script.  

## 📜 License
Licensed under the [MIT License](LICENSE).  
