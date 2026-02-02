export const phoneFormat = (number: string) => {
  // if (!number) return;

  const phone = number.replace(/[^\d]/g, "");

  if (phone.length <= 3) return phone;
  if (phone.length <= 7) {
    return `${phone.slice(0, 3)}-${phone.slice(3)}`;
  }
  return `${phone.slice(0, 3)}-${phone.slice(3, 7)}-${phone.slice(7, 11)}`;
};
