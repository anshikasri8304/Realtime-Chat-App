let messages = [];
let nextId = 1;

const getAll = () => messages;

const add = ({ username, text }) => {
  const message = { _id: String(nextId++), username, text, createdAt: new Date() };
  messages.push(message);
  return message;
};

module.exports = { getAll, add };