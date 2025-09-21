import * as yup from "yup";

export const buyTicketSchema = yup.object({
  numberOfTickets: yup
    .number()
    .typeError("Number of tickets must be a number")
    .required("Number of tickets is required")
    .integer("Ticket count must be an integer")
    .positive("Ticket number must be greater than zero"),

  referralAddress: yup
    .string()
    .optional()
    .matches(/^$|^[a-zA-Z0-9]{32,44}$/, "Invalid referral address"),
});