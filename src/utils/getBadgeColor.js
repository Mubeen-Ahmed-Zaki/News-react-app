const getBadgeColor = (type, category) => {
  const colors = ["bg-primary", "bg-success", "bg-danger", "bg-info"];

  const randomColor = colors[Math.floor(Math.random() * colors.length)];

   return randomColor; // default bhi random
};

export default getBadgeColor

