"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PythonService = void 0;
const axios_1 = __importDefault(require("axios"));
const PYTHON_SERVICE_URL = process.env.PYTHON_SERVICE_URL || 'http://localhost:8000';
class PythonService {
    async summarize(text, lang) {
        const response = await axios_1.default.post(`${PYTHON_SERVICE_URL}/summarize`, { text, lang }, { timeout: 120000 });
        return response.data.summary;
    }
}
exports.PythonService = PythonService;
