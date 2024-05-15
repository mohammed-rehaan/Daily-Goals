export const formatDate = (currentDate) => {
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return formattedDate.format(currentDate);
};
