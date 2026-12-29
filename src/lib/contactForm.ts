export interface ContactFormValues {
  name: string;
  email: string;
  businessName: string;
  service: string;
  budget: string;
  description: string;
  website?: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const name = values.name.trim();
  const email = values.email.trim();
  const service = values.service.trim();
  const description = values.description.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your full name.';
  } else if (name.length > 120) {
    errors.name = 'Name must be 120 characters or fewer.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email) || email.length > 160) {
    errors.email = 'Please enter a valid email address.';
  }

  if (values.businessName.trim().length > 140) {
    errors.businessName = 'Business name must be 140 characters or fewer.';
  }

  if (!service) {
    errors.service = 'Please select a service.';
  }

  if (description.length < 15) {
    errors.description = 'Please share a brief project overview (at least 15 characters).';
  } else if (description.length > 2500) {
    errors.description = 'Project description must be 2,500 characters or fewer.';
  }

  return errors;
}

export function formatInquirySummary(values: ContactFormValues): string {
  const lines = [
    `Client Name: ${values.name.trim()}`,
    `Client Email: ${values.email.trim()}`,
    `Business Name: ${values.businessName.trim() || 'Not specified'}`,
    `Service Required: ${values.service.trim()}`,
    `Estimated Budget: ${values.budget.trim() || 'Not specified'}`,
    '',
    'Project Description:',
    values.description.trim(),
  ];
  return lines.join('\n');
}

export function buildMailtoHref(values: ContactFormValues, recipient = 'techstakd@gmail.com'): string {
  const subject = `New STAKD Project Inquiry — ${values.name.trim() || 'Client'}`;
  const body = formatInquirySummary(values);
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
