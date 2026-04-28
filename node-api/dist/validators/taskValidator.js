"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTaskSchema = exports.SUPPORTED_LANGUAGES = void 0;
const zod_1 = require("zod");
exports.SUPPORTED_LANGUAGES = ['pt', 'en', 'es'];
exports.createTaskSchema = zod_1.z.object({
    text: zod_1.z.string().min(1, 'Field "text" is required'),
    lang: zod_1.z.enum(exports.SUPPORTED_LANGUAGES, {
        errorMap: () => ({ message: 'Language not supported' }),
    }),
});
