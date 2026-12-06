// Shared Gmail transport for the contact, enquiry and sell-a-bike forms.
// Needs GMAIL_USER and GMAIL_APP_PASSWORD (a Google app password, not the account password).
import nodemailer from 'nodemailer'

export function createMailer() {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  })
}

