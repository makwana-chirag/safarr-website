export const confirmationMsg = (phoneNumber: string) =>
  `Login with ${phoneNumber} & your username will appear.`;

export const attachCounteryCode = (phoneNumber: string) => {
  return `+91\u00A0\u00A0${phoneNumber}`;
};
