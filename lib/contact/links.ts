export function whatsappLink(number: string, message?: string): string {
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function instagramLink(username: string): string {
  return `https://instagram.com/${username}`;
}
