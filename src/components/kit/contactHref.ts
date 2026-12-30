export const telHref = (phone: string) => (/[1-9]/.test(phone) ? `tel:${phone.replace(/[^\d+]/g, "")}` : undefined);

export const mailHref = (email: string) => (/@example\.(com|org)$/i.test(email.trim()) ? undefined : `mailto:${email}`);
