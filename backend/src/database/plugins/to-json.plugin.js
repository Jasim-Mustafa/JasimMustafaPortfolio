function transformDocument(_document, returnedObject) {
  returnedObject.id = returnedObject._id.toString();
  delete returnedObject._id;
}

function toJSONPlugin(schema) {
  const serializerOptions = {
    virtuals: true,
    versionKey: false,
    transform: transformDocument,
  };

  schema.set("toJSON", serializerOptions);
  schema.set("toObject", serializerOptions);
}

module.exports = {
  toJSONPlugin,
};