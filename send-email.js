name: Automated Daily Connect Immediately Emails

on:
  workflow_dispatch:
  schedule:
    - cron: '30 4,8,12 * * *'

jobs:
  send-emails:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm install

      - name: Run automated email script
        run: node send-email.js
        env:
          GMAIL_USER: connectimmediately@gmail.com
          GMAIL_APP_PASSWORD: ${{ secrets.EMAIL_PASS }}
          RECIPIENT_EMAIL: connectimmediately@gmail.com
          COURSE_TRACK: English Speaking
          STUDENT_NAME: Learner
