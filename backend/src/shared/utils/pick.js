function pick(payload, keys) {
  return keys.reduce((result, key) => {
    if (Object.prototype.hasOwnProperty.call(payload, key)) {
      result[key] = payload[key];
    }

    return result;
  }, {});
}

module.exports = {
  pick,
};