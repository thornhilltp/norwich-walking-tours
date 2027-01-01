// Every edition with its own web page, newest first. The sign-up page lists the
// ones that have gone out; the welcome email links to that list (Tom 2027-01-01).
// Add a line here for each new edition, with the time its email is sent.
export const EDITIONS = [
  { slug: "cow-tower", title: "The cow at the top of the tower", by: "Tom", out: new Date("2027-01-14T08:00:00Z") },
];

export const isOut = (e: { out: Date }) => e.out <= new Date();
