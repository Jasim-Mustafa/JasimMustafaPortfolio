const mongoose = require("mongoose");

const { toJSONPlugin } = require("../plugins/to-json.plugin");

const baseSchemaOptions = {
  timestamps: true,
  minimize: false,
};

function createSchema(definition, options = {}) {
  const schema = new mongoose.Schema(definition, {
    ...baseSchemaOptions,
    ...options,
  });

  schema.plugin(toJSONPlugin);

  return schema;
}

function createSubSchema(definition, options = {}) {
  return new mongoose.Schema(definition, {
    _id: false,
    id: false,
    minimize: false,
    ...options,
  });
}

module.exports = {
  createSchema,
  createSubSchema,
};