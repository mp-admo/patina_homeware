/**
 * Inquiry flow: the dialog, the "Text us" links and form submission.
 */
import { enableDialogClose } from './dialog';

const REQUEST_TIMEOUT_MS = 15000;

// Without a chosen piece the message is the whole request, so it is required.
const COPY = {
  item: { title: 'Inquire about this piece', placeholder: 'Is it still available? Can you deliver?' },
  general: {
    title: 'Tell us what you’re looking for',
    placeholder: 'e.g. A dining table for six, solid wood, up to $800',
  },
};

const dialog = document.querySelector<HTMLDialogElement>('[data-inquiry-dialog]');

function smsHref(phone: string, item?: string): string {
  const message = item
    ? `Hi Patina, I'm interested in ${item}. Could you tell me more?`
    : "Hi Patina, I'm looking for ";
  return `sms:${phone}?&body=${encodeURIComponent(message)}`;
}

function syncTextLink(link: HTMLAnchorElement, item?: string): void {
  const { phone } = link.dataset;
  if (phone) link.href = smsHref(phone, item);
}

/** Rules the HTML attributes cannot express: email or phone, and a non-blank required message. */
function syncValidity(form: HTMLFormElement): void {
  const email = form.elements.namedItem('email') as HTMLInputElement;
  const phone = form.elements.namedItem('phone') as HTMLInputElement;
  const isMissing = !email.value.trim() && !phone.value.trim();
  email.setCustomValidity(isMissing ? 'Please add an email or a phone number.' : '');

  const message = form.elements.namedItem('message') as HTMLTextAreaElement;
  const isBlank = message.required && message.value !== '' && !message.value.trim();
  message.setCustomValidity(isBlank ? 'Please tell us what you are looking for.' : '');
}

function setState(form: HTMLFormElement, state: 'idle' | 'sending' | 'sent' | 'error', message = ''): void {
  form.dataset.state = state;
  const status = form.querySelector<HTMLElement>('.form__status');
  const submit = form.querySelector<HTMLButtonElement>('.form__submit');
  if (status) status.textContent = message;
  if (submit) submit.disabled = state === 'sending';
}

function openDialog(item = '', fromFinds = false): void {
  if (!dialog) return;

  const title = dialog.querySelector<HTMLElement>('[data-dialog-title]');
  const label = dialog.querySelector<HTMLElement>('[data-dialog-item]');
  const form = dialog.querySelector<HTMLFormElement>('[data-inquiry-form]');
  const textLink = dialog.querySelector<HTMLAnchorElement>('[data-text-us]');

  const copy = item ? COPY.item : COPY.general;
  const hint = dialog.querySelector<HTMLElement>('[data-dialog-hint]');

  if (title) title.textContent = fromFinds ? 'Inquire about my finds' : copy.title;
  if (hint) hint.hidden = Boolean(item);
  if (label) {
    label.textContent = item;
    label.hidden = !item;
  }
  if (textLink) syncTextLink(textLink, item);

  if (form) {
    // Start fresh after a sent inquiry; otherwise keep what was already typed.
    if (form.dataset.state === 'sent') form.reset();
    if (form.dataset.state !== 'sending') setState(form, 'idle');
    (form.elements.namedItem('item') as HTMLInputElement).value = item;

    const message = form.elements.namedItem('message') as HTMLTextAreaElement;
    message.required = !item;
    message.placeholder = copy.placeholder;
    syncValidity(form);
  }

  dialog.showModal();
}

/** Used when no webhook is configured: opens the visitor's email app. */
function mailtoHref(email: string, data: FormData): string {
  const item = String(data.get('item') ?? '');
  const subject = item ? `Inquiry: ${item}` : 'Inquiry';
  const lines = ['item', 'name', 'email', 'phone', 'zip', 'message']
    .map((key) => [key, String(data.get(key) ?? '').trim()])
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}: ${value}`);
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

async function submitInquiry(form: HTMLFormElement): Promise<void> {
  const data = new FormData(form);
  if (data.get('company')) return;
  data.delete('company');

  const { webhook, email = '', phone = '' } = form.dataset;

  if (!webhook) {
    window.location.href = mailtoHref(email, data);
    setState(form, 'idle', `Your email app should open with the details. If it does not, write to ${email}.`);
    return;
  }

  data.append('source', window.location.href);
  data.append('submittedAt', new Date().toISOString());
  setState(form, 'sending', 'Sending…');

  try {
    const response = await fetch(webhook, {
      method: 'POST',
      body: data,
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`Webhook responded with ${response.status}`);
    setState(form, 'sent');
    form.querySelector<HTMLElement>('.form__success')?.focus();
  } catch {
    setState(form, 'error', `Something went wrong. Please call or text ${phone}, or write to ${email}.`);
  }
}

document.querySelectorAll<HTMLAnchorElement>('[data-text-us]').forEach((link) => syncTextLink(link));

document.querySelectorAll<HTMLFormElement>('[data-inquiry-form]').forEach((form) => {
  syncValidity(form);
  form.addEventListener('input', () => syncValidity(form));
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (form.dataset.state !== 'sending') void submitInquiry(form);
  });
});

document.addEventListener('click', (event) => {
  const trigger = (event.target as Element).closest<HTMLElement>('[data-inquire]');
  if (trigger) openDialog(trigger.dataset.item, trigger.hasAttribute('data-finds-inquiry'));
});

if (dialog) enableDialogClose(dialog);
