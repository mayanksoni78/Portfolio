export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

export interface SanitizedContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  formattedBody: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export function validateAndFormatContactInput(
  input: ContactFormInput
): { ok: true; data: SanitizedContactPayload } | { ok: false; error: string } {
  const name = stripHeaderBreaks(input.name ?? '');
  const email = stripHeaderBreaks(input.email ?? '').toLowerCase();
  const message = (input.message ?? '').trim();

  if (name.length < 2 || name.length > 100) {
    return { ok: false, error: 'Please enter your name (2 to 100 characters).' };
  }

  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }

  if (message.length < 5 || message.length > 5000) {
    return { ok: false, error: 'Please enter a message (5 to 5000 characters).' };
  }

  const subject = `Portfolio Contact from ${name}`;
  const formattedBody = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    '',
    'Message:',
    message,
  ].join('\n');

  return {
    ok: true,
    data: {
      name,
      email,
      subject,
      message,
      formattedBody,
    },
  };
}
