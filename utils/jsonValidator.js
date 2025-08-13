import Ajv from "ajv";

export function validateSchema(data, schema) {
    const ajv = new Ajv();
    const validate = ajv.compile(schema);
    const result = validate(data);
    return {result, errors: JSON.stringify(validate.errors)};
}
