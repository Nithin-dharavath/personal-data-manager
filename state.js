let data = [];

// add ONE record
const add_record = (record) => {
  data.push(record);
};

// get ALL records
const get_record = () => {
  return data;
};

// replace ALL records (used when loading from storage)
const set_record = (newData) => {
  data = newData;
};

export { add_record, get_record, set_record };
