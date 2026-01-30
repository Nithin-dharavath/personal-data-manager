import { get_record, set_record } from "./state.js";

const STORAGE_KEY = "";

const saveData = () => {
  const records = get_record();                 // 1. get all data from state
  const jsonData = JSON.stringify(records);     // 2. convert JS → JSON
  localStorage.setItem(STORAGE_KEY, jsonData);  // 3. save permanently
};

const loadData = () => {
  const jsonData = localStorage.getItem(STORAGE_KEY);

  if (jsonData) {
    const records = JSON.parse(jsonData);  
    set_record(records);                         
  }
};

export { saveData, loadData };
