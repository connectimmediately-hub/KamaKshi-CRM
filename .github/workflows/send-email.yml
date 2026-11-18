name: Automated Daily Connect Immediately Emails

on:
  workflow_dispatch:
    inputs:
      recipient_email:
        description: 'Student/Professional Email Address'
        required: true
      student_name:
        description: 'Student Name'
        required: true
        default: 'Learner'
      course_track:
        description: 'Track (interview or professional)'
        required: true
        default: 'interview'

  # Automatically triggers 3 times a day (UTC schedule)
  schedule:
    - cron: '30 4,8,12 * * *'

jobs:
  send:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'

      - name: Install Dependencies
        run: npm install nodemailer

      - name: Send Email
        env:
          GMAIL_USER: ${{ secrets.GMAIL_USER }}
          GMAIL_APP_PASSWORD: ${{ secrets.GMAIL_APP_PASSWORD }}
          CRM_API_SECRET: ${{ secrets.CRM_API_SECRET }}
          RECIPIENT_EMAIL: ${{ github.event.inputs.recipient_email }}
          STUDENT_NAME: ${{ github.event.inputs.student_name }}
          COURSE_TRACK: ${{ github.event.inputs.course_track }}
        run: node send-email.js
