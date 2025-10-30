export type Notification = {
  message: string;
  date: string;
  type: "appointment" | "payment" | "transfer" | "newPatient";
  read: boolean;
};
