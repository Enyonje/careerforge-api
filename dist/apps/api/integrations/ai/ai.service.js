"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const rxjs_1 = require("rxjs");
const prompt_service_1 = require("./prompts/prompt.service");
let AiService = class AiService {
    constructor(http, promptService) {
        this.http = http;
        this.promptService = promptService;
    }
    async analyzeResume(resumeText) {
        const prompt = this.promptService.buildResumeAnalysis(resumeText);
        const response = await (0, rxjs_1.firstValueFrom)(this.http.post(process.env.AI_API_URL + '/chat', { prompt }, {
            headers: { Authorization: `Bearer ${process.env.AI_API_KEY}` },
        }));
        return response.data;
    }
};
exports.AiService = AiService;
exports.AiService = AiService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService,
        prompt_service_1.PromptService])
], AiService);
//# sourceMappingURL=ai.service.js.map