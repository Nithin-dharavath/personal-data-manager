const createRecord = (title, amount, category) => {
  if (!title) title = "unsaved";
  if (amount < 0) amount = 0;

  return {
    title,
    amount,
    category,
    createdAt: Date.now()
  };
};

export { createRecord };
